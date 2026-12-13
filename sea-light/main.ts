import ocean from './ocean.wgsl?raw'
import post from './post.wgsl?raw'
import { garden } from './garden'
import gardenShader from './garden.wgsl?raw'
import drift from './drift.wgsl?raw'
import { loadScene, randomSequence, type Batch } from './scene'

const canvas = document.querySelector('canvas')!
const status = document.querySelector('output')!
function fail(error: unknown) {
  console.error(error)
  status.textContent = String(error)
}

async function start() {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' })
  if (!adapter) throw Error('需要支持 WebGPU 的浏览器。请使用新版 Chrome 打开 localhost。')
  const device = await adapter.requestDevice()
  let stopped = false
  device.addEventListener('uncapturederror', (e) => {
    stopped = true
    fail(e.error.message)
  })
  device.lost.then((info) => {
    stopped = true
    fail(`GPU 连接中断，请刷新。${info.message}`)
  })
  const ctx = canvas.getContext('webgpu')!
  const format = navigator.gpu.getPreferredCanvasFormat()
  ctx.configure({ device, format, alphaMode: 'opaque' })
  const hdr = 'rgba16float'
  // Ocean provides the frame, projection and noise shared by both geometry shaders.
  const module = device.createShaderModule({ code: ocean + gardenShader + drift, label: 'Scene' }),
    film = device.createShaderModule({ code: post, label: 'Film' })
  for (const mod of [module, film]) {
    const info = await mod.getCompilationInfo()
    const errors = info.messages.filter((m) => m.type === 'error')
    if (errors.length) throw Error(errors.map((m) => `${mod.label} ${m.lineNum}: ${m.message}`).join('\n'))
  }
  const params = new URLSearchParams(location.search)
  const stage = Number(params.get('stage') ?? 0)
  const frame = device.createBuffer({ size: 48, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
  const rand = randomSequence(934)
  const noise = device.createTexture({
    size: [256, 256],
    format: 'rg8unorm',
    usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING,
  })
  device.queue.writeTexture(
    { texture: noise },
    Uint8Array.from({ length: 256 * 256 * 2 }, () => rand() * 256),
    { bytesPerRow: 512 },
    [256, 256],
  )
  const F = GPUShaderStage.FRAGMENT
  const group = device.createBindGroupLayout({
    entries: [
      { binding: 0, visibility: F | GPUShaderStage.VERTEX, buffer: {} },
      { binding: 1, visibility: F, sampler: {} },
      ...[2, 3, 4].map((binding) => ({ binding, visibility: F, texture: {} })),
    ],
  })
  const layout = device.createPipelineLayout({ bindGroupLayouts: [group] })
  const buffers: GPUVertexBufferLayout[] = [
    {
      arrayStride: 40,
      attributes: [
        { shaderLocation: 0, offset: 0, format: 'float32x3' },
        { shaderLocation: 1, offset: 12, format: 'float32x3' },
        { shaderLocation: 2, offset: 24, format: 'float32x4' },
      ],
    },
    {
      arrayStride: 32,
      stepMode: 'instance',
      attributes: [
        { shaderLocation: 3, offset: 0, format: 'float32x4' },
        { shaderLocation: 4, offset: 16, format: 'float32x4' },
      ],
    },
  ]
  const alpha: GPUBlendState = {
    color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha' },
    alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' },
  }
  function pipeline(vertex: string, fragment: string, blend?: GPUBlendState) {
    return device.createRenderPipeline({
      layout,
      vertex: { module, entryPoint: vertex, buffers: vertex === 'full' || vertex === 'mote' ? [] : buffers },
      fragment: { module, entryPoint: fragment, targets: [{ format: hdr, blend }] },
      depthStencil: {
        format: 'depth24plus',
        depthCompare: vertex === 'full' ? 'always' : 'less',
        depthWriteEnabled: !blend && vertex !== 'full',
      },
    })
  }
  const sky = pipeline('full', 'sky'),
    solid = pipeline('model', 'shade'),
    thin = pipeline('model', 'shade', alpha)
  const particles = pipeline('mote', 'sparkle', alpha)
  const plants = pipeline('frond', 'pigment'),
    flora = garden(device)
  function filter(entryPoint: string, target: GPUTextureFormat = hdr) {
    return device.createRenderPipeline({
      layout: 'auto',
      vertex: { module: film, entryPoint: 'quad' },
      fragment: { module: film, entryPoint, targets: [{ format: target }] },
    })
  }
  const bright = filter('extract'),
    down = filter('reduce'),
    composite = filter('finish', format)
  const linear = device.createSampler({ minFilter: 'linear', magFilter: 'linear', mipmapFilter: 'linear' })
  const scene = await loadScene(device)
  if (stopped) return
  const textures = device.createBindGroup({
    layout: group,
    entries: [
      { binding: 0, resource: { buffer: frame } },
      {
        binding: 1,
        resource: device.createSampler({
          addressModeU: 'repeat',
          addressModeV: 'repeat',
          minFilter: 'linear',
          magFilter: 'linear',
        }),
      },
      ...[noise, ...scene.images].map((tex, i) => ({ binding: i + 2, resource: tex.createView() })),
    ],
  })
  const levels = 6
  function targets(w: number, h: number) {
    const usage = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
    const color = device.createTexture({ size: [w, h], format: hdr, usage })
    const depth = device.createTexture({
      size: [w, h],
      format: 'depth24plus',
      usage: GPUTextureUsage.RENDER_ATTACHMENT,
    })
    const glow = device.createTexture({ size: [w >> 1, h >> 1], format: hdr, usage, mipLevelCount: levels })
    const mips = Array.from({ length: levels }, (_, baseMipLevel) =>
      glow.createView({ baseMipLevel, mipLevelCount: 1 }),
    )
    const view = color.createView()
    function bind(pipe: GPURenderPipeline, ...resources: GPUBindingResource[]) {
      return device.createBindGroup({
        layout: pipe.getBindGroupLayout(0),
        entries: [linear, ...resources].map((resource, binding) => ({ binding, resource })),
      })
    }
    return {
      w,
      h,
      view,
      depth: depth.createView(),
      mips,
      steps: mips.map((_, i) => (i ? bind(down, mips[i - 1]) : bind(bright, view))),
      output: bind(composite, view, glow.createView(), { buffer: frame }),
      destroy: () => {
        color.destroy()
        depth.destroy()
        glow.destroy()
      },
    }
  }
  let target: ReturnType<typeof targets> | undefined
  let time = 0,
    prev = 0,
    paused = params.has('freeze') || matchMedia('(prefers-reduced-motion: reduce)').matches,
    dirty = true
  let dx = 0,
    dy = 0,
    px = 0,
    py = 0
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary) return
    px = e.clientX
    py = e.clientY
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (!e.isPrimary || !canvas.hasPointerCapture(e.pointerId)) return
    const limit = Math.min(0.16, (0.125 * innerWidth) / innerHeight)
    dx = Math.min(limit, Math.max(-limit, dx - (e.clientX - px) / innerHeight))
    dy = Math.min(0.09, Math.max(-0.09, dy + (e.clientY - py) / innerHeight))
    px = e.clientX
    py = e.clientY
    dirty = true
  }
  canvas.ondblclick = () => {
    dx = dy = 0
    dirty = true
  }
  window.onkeydown = (e) => {
    if (e.code === 'Space' && !e.repeat) paused = !paused
  }
  window.onresize = () => {
    dirty = true
  }
  const parameters = new Float32Array(12)
  function draw(now: number) {
    if (stopped) return
    requestAnimationFrame(draw)
    if (paused && !dirty) return
    if (!paused) time += Math.min(0.05, (now - prev) * 0.001)
    prev = now
    dirty = false
    // Supersample smaller screens without allocating a full Retina-resolution HDR chain.
    const ratio = Math.min(
      Math.max(devicePixelRatio, 1.25),
      Math.sqrt(2900000 / (innerWidth * innerHeight)),
      device.limits.maxTextureDimension2D / Math.max(innerWidth, innerHeight),
    )
    const w = Math.max(64, Math.round(innerWidth * ratio)),
      h = Math.max(64, Math.round(innerHeight * ratio))
    if (!target || target.w !== w || target.h !== h) {
      target?.destroy()
      canvas.width = w
      canvas.height = h
      target = targets(w, h)
    }
    parameters.set([w, h, time, w / h, dx, dy, (0.17 * w) / h - dx, 0.39 - dy, stage])
    device.queue.writeBuffer(frame, 0, parameters)
    const enc = device.createCommandEncoder()
    const pass = enc.beginRenderPass({
      colorAttachments: [{ view: target.view, loadOp: 'clear', storeOp: 'store' }],
      depthStencilAttachment: {
        view: target.depth,
        depthClearValue: 1,
        depthLoadOp: 'clear',
        depthStoreOp: 'discard',
      },
    })
    pass.setBindGroup(0, textures)
    pass.setPipeline(sky)
    pass.draw(3)
    function drawBatches(pipe: GPURenderPipeline, items: Batch[]) {
      pass.setPipeline(pipe)
      for (const item of items) {
        pass.setVertexBuffer(0, item.vertices)
        pass.setVertexBuffer(1, item.instances)
        pass.setIndexBuffer(item.indices, 'uint32')
        pass.drawIndexed(item.count, item.copies)
      }
    }
    drawBatches(solid, scene.opaque)
    if (stage === 0 || stage >= 4) {
      drawBatches(solid, scene.schools)
      drawBatches(plants, [flora])
    }
    drawBatches(stage === 1 || stage === 2 ? solid : thin, scene.fins)
    if (stage === 0 || stage >= 4) {
      pass.setPipeline(particles)
      pass.draw(6, 1820)
    }
    pass.end()
    function process(pipe: GPURenderPipeline, group: GPUBindGroup, view: GPUTextureView) {
      const pass = enc.beginRenderPass({ colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store' }] })
      pass.setPipeline(pipe)
      pass.setBindGroup(0, group)
      pass.draw(3)
      pass.end()
    }
    if (stage === 0 || stage >= 5) {
      for (let i = 0; i < levels; i++) process(i ? down : bright, target.steps[i], target.mips[i])
    }
    process(composite, target.output, ctx.getCurrentTexture().createView())
    device.queue.submit([enc.finish()])
  }
  status.textContent = ''
  requestAnimationFrame(draw)
}
start().catch(fail)
