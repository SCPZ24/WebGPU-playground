import { mat4, vec3 } from 'wgpu-matrix'
import { cloudBank } from './clouds'
import { loadScene } from './scene'
import shader from './render.wgsl?raw'
import originalShader from './original.wgsl?raw'

const canvas = document.querySelector('canvas')!
const status = document.querySelector<HTMLElement>('#status')!
const toast = document.querySelector<HTMLElement>('#toast')!
let toastTimer: number
function notify(message: string) {
  toast.textContent = message
  toast.dataset.show = 'true'
  clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => delete toast.dataset.show, 1800)
}
function fail(error: unknown) {
  status.textContent = String(error)
  console.error(error)
}

async function start() {
  let lowPower = new URLSearchParams(location.search).has('low')
  // Documentary stills: ?stage=1..5 walks from clay to the finished frame.
  const stage = Number(new URLSearchParams(location.search).get('stage') ?? 0)
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'low-power' })
  if (!adapter) throw Error('需要支持 WebGPU 的浏览器，请通过 localhost 或 HTTPS 打开。')
  const device = await adapter.requestDevice()
  let stopped = false
  device.onuncapturederror = (e) => {
    stopped = true
    fail(e.error.message)
  }
  device.lost.then((info) => {
    stopped = true
    fail(`WebGPU 设备连接中断，请刷新。${info.message}`)
  })
  const context = canvas.getContext('webgpu')!
  const format = navigator.gpu.getPreferredCanvasFormat()
  context.configure({ device, format })
  const module = device.createShaderModule({ code: shader })
  const info = await module.getCompilationInfo()
  for (const m of info.messages) if (m.type === 'error') throw Error(`WGSL ${m.lineNum}: ${m.message}`)
  const originalModule = device.createShaderModule({ code: originalShader })
  const [
    { vertices, indices, nprStart, gardenStart, originalCount, shadowCount, atlas, materials, loadOriginalTextures },
    clouds,
  ] = await Promise.all([loadScene(device), cloudBank(device)])
  function buffer(data: Float32Array<ArrayBuffer> | Uint32Array<ArrayBuffer>, usage: GPUBufferUsageFlags) {
    const gpu = device.createBuffer({ size: data.byteLength, usage: usage | GPUBufferUsage.COPY_DST })
    device.queue.writeBuffer(gpu, 0, data)
    return gpu
  }
  const vb = buffer(vertices, GPUBufferUsage.VERTEX),
    ib = buffer(indices, GPUBufferUsage.INDEX)
  const nprCount = indices.length - nprStart
  const gardenVisible = stage === 0 || stage >= 4
  const nprLimit = gardenVisible ? nprCount : gardenStart - nprStart
  const uniforms = buffer(new Float32Array(64), GPUBufferUsage.UNIFORM)
  const buffers: GPUVertexBufferLayout[] = [
    {
      arrayStride: 36,
      attributes: [
        { shaderLocation: 0, offset: 0, format: 'float32x3' },
        { shaderLocation: 1, offset: 12, format: 'float32x3' },
        { shaderLocation: 2, offset: 24, format: 'float32x2' },
        { shaderLocation: 3, offset: 32, format: 'float32' },
      ],
    },
  ]
  const depthStencil: GPUDepthStencilState = {
    format: 'depth32float',
    depthWriteEnabled: true,
    depthCompare: 'less',
  }
  const shadow = device.createTexture({
    size: [4096, 4096],
    format: 'depth32float',
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
  })
  const shadowPipe = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module, entryPoint: 'shadowVS', buffers },
    depthStencil: { ...depthStencil, depthBias: 2, depthBiasSlopeScale: 1.5 },
  })
  const targets = [{ format: 'rgba16float' as const }]
  // WebGPU bakes the sample count into pipelines and bind-group layouts are
  // inferred per pipeline. Keep both sets ready for P, without reloading assets.
  function scenePipelines(count: 1 | 4) {
    const multisample = { count }
    const meshPipe = device.createRenderPipeline({
      layout: 'auto',
      vertex: { module, entryPoint: 'meshVS', buffers },
      fragment: { module, entryPoint: 'meshFS', targets },
      multisample,
      depthStencil,
    })
    const skyPipe = device.createRenderPipeline({
      layout: 'auto',
      vertex: { module, entryPoint: 'fullVS' },
      fragment: { module, entryPoint: 'skyFS', targets },
      multisample,
      depthStencil: { ...depthStencil, depthWriteEnabled: false, depthCompare: 'less-equal' },
    })
    const originalPipe = device.createRenderPipeline({
      layout: 'auto',
      vertex: { module: originalModule, entryPoint: 'originalVS', buffers },
      fragment: { module: originalModule, entryPoint: 'originalFS', targets: [{ format }] },
      multisample,
      depthStencil,
    })
    const skyGroup = group(skyPipe, { ...common, 2: linear, 6: clouds.createView() })
    const meshGroup = group(meshPipe, {
      ...common,
      1: atlas.createView(),
      2: linear,
      3: shadow.createView(),
      4: device.createSampler({ compare: 'less-equal', minFilter: 'linear', magFilter: 'linear' }),
    })
    return {
      count,
      skyPipe,
      skyGroup,
      meshPipe,
      meshGroup,
      originalPipe,
      originalGroup: undefined as GPUBindGroup | undefined,
    }
  }
  const brightPipe = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module, entryPoint: 'fullVS' },
    fragment: { module, entryPoint: 'brightFS', targets },
  })
  const postPipe = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module, entryPoint: 'fullVS' },
    fragment: { module, entryPoint: 'postFS', targets: [{ format }] },
  })
  function group(pipe: GPURenderPipeline, entries: Record<number, GPUBindingResource>) {
    return device.createBindGroup({
      layout: pipe.getBindGroupLayout(0),
      entries: Object.entries(entries).map(([binding, resource]) => ({ binding: +binding, resource })),
    })
  }
  const linear = device.createSampler({
    minFilter: 'linear',
    magFilter: 'linear',
    mipmapFilter: 'linear',
    addressModeU: 'repeat',
    addressModeV: 'repeat',
  })
  const common = { 0: { buffer: uniforms } }
  const shadowGroup = group(shadowPipe, common)
  const quality = scenePipelines(4),
    economy = scenePipelines(1)
  let original = false
  let pendingTextures: Promise<GPUTexture> | undefined
  async function toggleOriginal() {
    original = !original
    if (original && !quality.originalGroup) {
      notify('正在加载 GLB 原始材质…')
      try {
        pendingTextures ??= loadOriginalTextures()
        const extra = await pendingTextures
        if (!original || quality.originalGroup || stopped) return
        const resources = {
          ...common,
          1: atlas.createView(),
          2: linear,
          3: extra.createView(),
          4: { buffer: buffer(materials, GPUBufferUsage.STORAGE) },
        }
        for (const mode of [quality, economy]) mode.originalGroup = group(mode.originalPipe, resources)
      } catch (error) {
        pendingTextures = undefined
        if (!original) return
        original = false
        console.error(error)
        notify('原始材质加载失败，请按 B 重试')
        invalidate()
        return
      }
    }
    notify(original ? '原始材质 · NPR 关闭' : '风过桥畔 · NPR 开启')
    resize()
  }
  const sun = vec3.normalize([-1, 0.91, -0.32])
  const center = [3, 3, -2]
  const light = mat4.multiply(
    mat4.ortho(-4, 4, -4, 4, 0.1, 45),
    mat4.lookAt(vec3.addScaled(center, sun, 20), center, [0, 1, 0]),
  )
  const data = new Float32Array(64)
  data.set(light, 32)
  data.set(sun, 52)
  let yaw: number, pitch: number, distance: number
  let velYaw = 0,
    velPitch = 0,
    velZoom = 0
  const arrowKeys = new Set<string>()
  const arrows = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'])
  function reset() {
    yaw = 0.268
    pitch = -0.14
    distance = 2.81
    velYaw = 0
    velPitch = 0
    velZoom = 0
  }
  reset()
  let elapsed = 0,
    dusk = location.hash !== '#day',
    paused =
      new URLSearchParams(location.search).has('freeze') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
  const clamp = device.createSampler({ magFilter: 'linear', minFilter: 'linear' })
  let bloom: GPUTexture, brightGroup: GPUBindGroup
  let msaa: GPUTexture | undefined, depth: GPUTexture, color: GPUTexture, postGroup: GPUBindGroup
  let shadowsDirty = true
  function render() {
    const w = canvas.width,
      h = canvas.height
    const aspect = w / h,
      fit = Math.max(1, 0.893 / aspect)
    const reframe = Math.min(1, Math.max(0, 1.5 - aspect) + Math.max(0, 1 - distance / 2.8) * 1.9)
    const focus = [3.075 + 0.244 * reframe, 3.967 + 0.13 * (fit - 1), -1.65]
    const eye = vec3.addScaled(
      focus,
      [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)],
      distance,
    )
    const vp = mat4.multiply(
      mat4.perspective(2 * Math.atan(0.304 * fit), aspect, 0.025, 100),
      mat4.lookAt(eye, focus, [0, 1, 0]),
    )
    data.set(vp)
    data.set(mat4.inverse(vp), 16)
    data.set(eye, 48)
    data.set([w, h, elapsed, Number(dusk), Number(lowPower), stage], 56)
    device.queue.writeBuffer(uniforms, 0, data)
    const cmd = device.createCommandEncoder()
    function draw(
      pass: GPURenderPassEncoder,
      pipeline: GPURenderPipeline,
      bind: GPUBindGroup,
      count: number,
      first = nprStart,
    ) {
      pass.setPipeline(pipeline)
      pass.setBindGroup(0, bind)
      pass.setVertexBuffer(0, vb)
      pass.setIndexBuffer(ib, 'uint32')
      pass.drawIndexed(count, 1, first)
    }
    const depthAttachment: GPURenderPassDepthStencilAttachment = {
      view: depth.createView(),
      depthClearValue: 1,
      depthLoadOp: 'clear',
      depthStoreOp: 'discard',
    }
    const { meshPipe, meshGroup, skyPipe, skyGroup, originalPipe, originalGroup } = lowPower
      ? economy
      : quality
    const destination =
      original && originalGroup ? context.getCurrentTexture().createView() : color.createView()
    const output: GPURenderPassColorAttachment = {
      view: msaa?.createView() ?? destination,
      resolveTarget: msaa ? destination : undefined,
      loadOp: 'clear',
      storeOp: msaa ? 'discard' : 'store',
    }
    if (original && originalGroup) {
      output.clearValue = [0.28, 0.3, 0.34, 1]
      const pass = cmd.beginRenderPass({
        colorAttachments: [output],
        depthStencilAttachment: depthAttachment,
      })
      draw(pass, originalPipe, originalGroup, originalCount, 0)
      pass.end()
      device.queue.submit([cmd.finish()])
      return
    }
    // Static shadow plate: camera motion and wind do not require re-rasterizing it.
    if (shadowsDirty) {
      const pass = cmd.beginRenderPass({
        colorAttachments: [],
        depthStencilAttachment: {
          view: shadow.createView(),
          depthClearValue: 1,
          depthLoadOp: 'clear',
          depthStoreOp: 'store',
        },
      })
      draw(pass, shadowPipe, shadowGroup, shadowCount)
      pass.end()
      shadowsDirty = false
    }
    const pass = cmd.beginRenderPass({
      colorAttachments: [output],
      depthStencilAttachment: depthAttachment,
    })
    draw(pass, meshPipe, meshGroup, nprLimit)
    pass.setPipeline(skyPipe)
    pass.setBindGroup(0, skyGroup)
    pass.draw(3)
    pass.end()
    const bright = cmd.beginRenderPass({
      colorAttachments: [{ view: bloom.createView(), loadOp: 'clear', storeOp: 'store' }],
    })
    bright.setPipeline(brightPipe)
    bright.setBindGroup(0, brightGroup)
    bright.draw(3)
    bright.end()
    const post = cmd.beginRenderPass({
      colorAttachments: [
        { view: context.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'store' },
      ],
    })
    post.setPipeline(postPipe)
    post.setBindGroup(0, postGroup)
    post.draw(3)
    post.end()
    device.queue.submit([cmd.finish()])
  }
  function resize() {
    const mode = lowPower ? economy : quality
    const scale = Math.min(
      devicePixelRatio,
      lowPower ? 1.25 : Infinity,
      (lowPower ? 1600 : 2560) / Math.max(canvas.clientWidth, canvas.clientHeight),
    )
    const size = [
      (canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))),
      (canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))),
    ]
    msaa?.destroy()
    depth?.destroy()
    color?.destroy()
    bloom?.destroy()
    const showOriginal = original && mode.originalGroup
    msaa =
      mode.count === 1
        ? undefined
        : device.createTexture({
            size,
            format: showOriginal ? format : 'rgba16float',
            sampleCount: mode.count,
            usage: GPUTextureUsage.RENDER_ATTACHMENT,
          })
    depth = device.createTexture({
      size,
      format: 'depth32float',
      sampleCount: mode.count,
      usage: GPUTextureUsage.RENDER_ATTACHMENT,
    })
    invalidate()
    if (showOriginal) return
    color = device.createTexture({
      size,
      format: 'rgba16float',
      usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
    })
    bloom = device.createTexture({
      size: size.map((x) => Math.ceil(x / 4)),
      format: 'rgba16float',
      usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
    })
    const shaded = { ...common, 2: clamp, 5: color.createView() }
    brightGroup = group(brightPipe, shaded)
    postGroup = group(postPipe, { ...shaded, 7: bloom.createView() })
  }
  canvas.onpointerdown = (e) => canvas.setPointerCapture(e.pointerId)
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return
    velYaw = 0
    velPitch = 0
    // This is an open film set, not a closed environment.
    yaw = Math.min(0.76, Math.max(0.04, yaw - e.movementX * 0.002))
    pitch = Math.min(0.045, Math.max(-0.32, pitch + e.movementY * 0.002))
    invalidate()
  }
  function isCameraIdle() {
    return (
      !arrowKeys.size &&
      Math.abs(velYaw) <= 1e-4 &&
      Math.abs(velPitch) <= 1e-4 &&
      Math.abs(velZoom) <= 1e-4
    )
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    if (isCameraIdle()) camLast = performance.now()
    const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY
    velZoom = Math.max(-1.2, Math.min(1.2, velZoom + delta * 0.0035))
    schedule()
  }
  canvas.ondblclick = () => {
    reset()
    invalidate()
  }
  window.onresize = resize
  window.onhashchange = () => {
    dusk = location.hash !== '#day'
    invalidate()
  }
  window.onkeydown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (arrows.has(e.code)) {
      e.preventDefault()
      if (isCameraIdle()) camLast = performance.now()
      arrowKeys.add(e.code)
      schedule()
      return
    }
    if (e.repeat) return
    if (e.code === 'Space') {
      e.preventDefault()
      paused = !paused
    } else if (e.code === 'KeyB') {
      void toggleOriginal()
      return
    } else if (e.code === 'KeyP') {
      lowPower = !lowPower
      resize()
      notify(lowPower ? '省电模式 · 15 FPS · 关闭 MSAA' : '高画质模式 · 30 FPS · 4× MSAA')
      return
    } else if (e.code === 'KeyT') {
      dusk = !dusk
      if (original) notify(`NPR 光照 · ${dusk ? '黄昏' : '晴昼'} · 按 B 查看`)
    } else if (e.code === 'KeyR') reset()
    else return
    invalidate()
  }
  window.onkeyup = (e) => {
    arrowKeys.delete(e.code)
  }
  window.onblur = () => {
    arrowKeys.clear()
  }
  let requested = false,
    dirty = false,
    last = performance.now(),
    camLast = last
  function invalidate() {
    dirty = true
    schedule()
  }
  function schedule() {
    if (!requested && !stopped && !document.hidden) {
      requested = true
      requestAnimationFrame(frame)
    }
  }
  function frame(now: number) {
    requested = false
    if (stopped || document.hidden) return
    const camDt = Math.min(0.05, Math.max(0, (now - camLast) / 1000))
    camLast = now
    const inputX = Number(arrowKeys.has('ArrowRight')) - Number(arrowKeys.has('ArrowLeft'))
    const inputY = Number(arrowKeys.has('ArrowUp')) - Number(arrowKeys.has('ArrowDown'))
    let moving = false
    if (inputX || inputY || Math.abs(velYaw) > 1e-4 || Math.abs(velPitch) > 1e-4 || Math.abs(velZoom) > 1e-4) {
      const blend = 1 - Math.exp(-camDt * 3.5)
      velYaw += (inputX * 0.095 - velYaw) * blend
      velPitch += (inputY * 0.064 - velPitch) * blend
      if (!inputX && Math.abs(velYaw) < 1e-4) velYaw = 0
      if (!inputY && Math.abs(velPitch) < 1e-4) velPitch = 0
      const nextYaw = Math.min(0.76, Math.max(0.04, yaw + velYaw * camDt))
      const nextPitch = Math.min(0.045, Math.max(-0.32, pitch + velPitch * camDt))
      if (nextYaw === 0.04 || nextYaw === 0.76) velYaw = 0
      if (nextPitch === -0.32 || nextPitch === 0.045) velPitch = 0
      let nextDistance = distance
      if (Math.abs(velZoom) > 1e-4) {
        nextDistance = Math.max(1.1, Math.min(3.72, distance * Math.exp(velZoom * camDt)))
        if (nextDistance === 1.1 || nextDistance === 3.72) velZoom = 0
        velZoom *= Math.exp(-camDt * 4.5)
        if (Math.abs(velZoom) < 1e-4) velZoom = 0
      }
      if (nextYaw !== yaw || nextPitch !== pitch || nextDistance !== distance) {
        yaw = nextYaw
        pitch = nextPitch
        distance = nextDistance
        dirty = true
      }
      moving = !isCameraIdle()
    }
    const playing = !paused && !original
    const interval = 1000 / (lowPower ? 15 : 30)
    if (dirty || (playing && now - last >= interval - 1)) {
      if (playing) elapsed += Math.min(0.1, Math.max(0, now - last) / 1000)
      last = now
      render()
      dirty = false
    }
    if (playing || moving) schedule()
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      arrowKeys.clear()
      return
    }
    last = performance.now()
    camLast = last
    invalidate()
  })
  resize()
  if (!stopped) status.textContent = ''
}
start().catch(fail)
