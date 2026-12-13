import { mat4 } from 'wgpu-matrix'
import { loadCafe } from './cafe'
import common from './common.wgsl?raw'
import cafeCode from './cafe.wgsl?raw'
import skyCode from './sky.wgsl?raw'
import postCode from './post.wgsl?raw'
import clouds from './art/towers.webp'
import trees from './art/grove.webp'
import leaves from './art/bough.webp'
import flowers from './art/flowers.webp'

const canvas = document.querySelector('canvas')!
const status = document.querySelector<HTMLElement>('#status')!
const hdr = 'rgba16float'
const depth = 'depth24plus'
const sampleCount = 4

async function main() {
  const adapter = await navigator.gpu?.requestAdapter()
  const context = canvas.getContext('webgpu')
  if (!adapter || !context) throw Error('请使用支持 WebGPU 的浏览器。')
  const device = await adapter.requestDevice()
  const format = navigator.gpu.getPreferredCanvasFormat()
  const queue = device.queue
  let stopped = false
  function fail(message: string) {
    stopped = true
    console.error(message)
    status.textContent = message
    document.body.append(status)
  }
  device.addEventListener('uncapturederror', (e) => fail(e.error.message))
  device.lost.then((info) => {
    if (info.reason !== 'destroyed') fail('WebGPU 设备已断开，请刷新重试。')
  })
  context.configure({ device, format })
  async function texture(url: string) {
    const source = await createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none' })
    const size = [source.width, source.height]
    const tex = device.createTexture({
      size,
      format: 'rgba8unorm',
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
    })
    queue.copyExternalImageToTexture({ source }, { texture: tex }, size)
    source.close()
    return tex.createView()
  }
  const [cafe, towers, grove, branch, bush] = await Promise.all([
    loadCafe(device),
    texture(clouds),
    texture(trees),
    texture(leaves),
    texture(flowers),
  ])
  const params = new URLSearchParams(location.search)
  const stage = Number(params.get('stage') ?? 0)
  const frozen = params.has('freeze')
  const uniform = device.createBuffer({ size: 176, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST })
  const sampler = device.createSampler({ minFilter: 'linear', magFilter: 'linear' })
  const shadowSampler = device.createSampler({ minFilter: 'linear', magFilter: 'linear', compare: 'less-equal' })
  const shadowMap = device
    .createTexture({
      size: [2048, 2048],
      format: depth,
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT,
    })
    .createView()

  const module = (src: string) => device.createShaderModule({ code: common + src })
  const model = module(cafeCode),
    sky = module(skyCode),
    post = module(postCode)
  const buffers: GPUVertexBufferLayout[] = [12, 12, 8].map((arrayStride, shaderLocation) => ({
    arrayStride,
    attributes: [{ shaderLocation, offset: 0, format: arrayStride === 12 ? 'float32x3' : 'float32x2' }],
  }))
  const zWrite: GPUDepthStencilState = { format: depth, depthWriteEnabled: true, depthCompare: 'less' }
  const zRead: GPUDepthStencilState = { ...zWrite, depthWriteEnabled: false }
  const multisample = { count: sampleCount }
  const shadow = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module: model, entryPoint: 'shadow', buffers },
    depthStencil: zWrite,
  })
  const geometry = (glass: boolean) =>
    device.createRenderPipeline({
      layout: 'auto',
      vertex: { module: model, entryPoint: 'vert', buffers },
      fragment: {
        module: model,
        entryPoint: glass ? 'glass' : 'paint',
        targets: [
          {
            format: hdr,
            blend: glass
              ? {
                  color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha' },
                  alpha: { srcFactor: 'zero', dstFactor: 'one' },
                }
              : undefined,
          },
        ],
      },
      depthStencil: glass ? zRead : zWrite,
      multisample,
    })
  const paint = geometry(false),
    glass = geometry(true)
  const backdrop = device.createRenderPipeline({
    layout: 'auto',
    vertex: { module: sky, entryPoint: 'fullscreen' },
    fragment: { module: sky, entryPoint: 'sky', targets: [{ format: hdr }] },
    depthStencil: zRead,
    multisample,
  })
  function filter(entryPoint: string, stepX = 0, stepY = 0) {
    return device.createRenderPipeline({
      layout: 'auto',
      vertex: { module: post, entryPoint: 'fullscreen' },
      fragment: {
        module: post,
        entryPoint,
        constants: { stepX, stepY },
        targets: [{ format: entryPoint === 'finish' ? format : hdr }],
      },
    })
  }
  const horizontal = filter('diffuse', 1, 0),
    vertical = filter('diffuse', 0, 1),
    final = filter('finish')
  function bind(pipeline: GPURenderPipeline, ...resources: (GPUBindingResource | null)[]) {
    const entries: GPUBindGroupEntry[] = [{ binding: 0, resource: { buffer: uniform } }]
    resources.forEach((resource, i) => {
      if (resource) entries.push({ binding: i + 1, resource })
    })
    return device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries })
  }
  const shadowGroup = bind(shadow)
  const skyGroup = bind(backdrop, sampler, towers, grove)
  const facadeGroup = bind(paint, sampler, cafe.maps.createView(), shadowMap, shadowSampler, branch, grove)
  const glassGroup = bind(glass, sampler, null, null, null, branch)

  function camera(w: number, h: number) {
    // Off-axis composition: changing window shape never changes the camera's
    // orientation. Anchor the sill and retain the entrance on small screens.
    // The projected café covers ~347k design units. Aim at 1/4 of the frame,
    // clamping the crop so the counter and the top of the pole stay legible.
    const frameHeight = Math.max(920, Math.min(1000, Math.sqrt((1_400_000 * h) / w)))
    const scale = Math.min(h / frameHeight, w / 888)
    const width = w / scale,
      height = h / scale,
      center = Math.min(800, 363 + width * 0.29)
    const angle = (-11 * Math.PI) / 180,
      pitch = (27 * Math.PI) / 180
    const eye = [6 + 98 * Math.cos(angle), 98 * Math.sin(angle), 6]
    const look = mat4.lookAt(eye, [6, 0, 6 + 98 * Math.tan(pitch)], [0, 0, 1])
    const proj = mat4.perspective(2 * Math.atan(height * 0.001 * Math.tan(pitch)), w / h, 1, 700)
    proj[8] = ((center - 672) * 2) / width
    proj[9] = 1 - 1000 / height
    const light = mat4.lookAt([48, -118, 184], [10, 0, 20], [0, 0, 1])
    const data = new Float32Array(44)
    data.set(mat4.multiply(proj, look))
    data.set([w, h, width, height, center - width / 2, 1000 - height], 16)
    data.set(mat4.multiply(mat4.ortho(-70, 70, -70, 70, 1, 400), light), 24)
    data[40] = stage
    queue.writeBuffer(uniform, 0, data)
  }
  const cache: GPUTexture[] = []
  const scratch: GPUTexture[] = []
  function target(format: GPUTextureFormat, samples = 1, down = 1, temporary = false) {
    const size = [canvas.width / down, canvas.height / down]
    const usage = GPUTextureUsage.RENDER_ATTACHMENT | (samples === 1 ? GPUTextureUsage.TEXTURE_BINDING : 0)
    const tex = device.createTexture({ size, format, sampleCount: samples, usage })
    const pool = temporary ? scratch : cache
    pool.push(tex)
    return tex.createView()
  }
  function fullscreen(
    encoder: GPUCommandEncoder,
    view: GPUTextureView,
    pipeline: GPURenderPipeline,
    group: GPUBindGroup,
  ) {
    const pass = encoder.beginRenderPass({ colorAttachments: [{ view, loadOp: 'clear', storeOp: 'store' }] })
    pass.setPipeline(pipeline)
    pass.setBindGroup(0, group)
    pass.draw(3)
    pass.end()
  }
  let finalGroup: GPUBindGroup
  // Keep a pair of HDR cels at the current resolution. Reuse the shadow map,
  // MSAA and blur targets, then release intermediates until the next resize.
  function compose() {
    const ratio = Math.min(
      devicePixelRatio,
      Math.sqrt(4_100_000 / (innerWidth * innerHeight)),
      device.limits.maxTextureDimension2D / Math.max(innerWidth, innerHeight),
    )
    canvas.width = Math.max(4, Math.floor((innerWidth * ratio) / 4) * 4)
    canvas.height = Math.max(4, Math.floor((innerHeight * ratio) / 4) * 4)
    camera(canvas.width, canvas.height)
    cache.splice(0).forEach((t) => t.destroy())
    const color = target(hdr, sampleCount, 1, true),
      z = target(depth, sampleCount, 1, true)
    const ping = target(hdr, 1, 4, true)
    const lightPass = device.createCommandEncoder()
    const cast = lightPass.beginRenderPass({
      colorAttachments: [],
      depthStencilAttachment: {
        view: shadowMap,
        depthLoadOp: 'clear',
        depthStoreOp: 'store',
        depthClearValue: 1,
      },
    })
    cast.setPipeline(shadow)
    cast.setBindGroup(0, shadowGroup)
    cafe.draw(cast, false)
    cast.end()
    queue.submit([lightPass.finish()])
    function layer(night: number) {
      const scene = target(hdr),
        bloom = target(hdr, 1, 4)
      queue.writeBuffer(uniform, 22 * 4, new Float32Array([night]))
      const encoder = device.createCommandEncoder()
      const pass = encoder.beginRenderPass({
        colorAttachments: [{ view: color, resolveTarget: scene, loadOp: 'clear', storeOp: 'discard' }],
        depthStencilAttachment: { view: z, depthLoadOp: 'clear', depthStoreOp: 'discard', depthClearValue: 1 },
      })
      pass.setPipeline(backdrop)
      pass.setBindGroup(0, skyGroup)
      pass.draw(3)
      pass.setPipeline(paint)
      pass.setBindGroup(0, facadeGroup)
      cafe.draw(pass, false, true)
      if (stage !== 1) {
        pass.setPipeline(glass)
        pass.setBindGroup(0, glassGroup)
        cafe.draw(pass, true)
      }
      pass.end()
      fullscreen(encoder, ping, horizontal, bind(horizontal, sampler, scene))
      fullscreen(encoder, bloom, vertical, bind(vertical, sampler, ping))
      queue.submit([encoder.finish()])
      return { scene, bloom }
    }
    const noon = layer(0),
      midnight = layer(1)
    finalGroup = bind(final, sampler, noon.scene, noon.bloom, branch, bush, midnight.scene, midnight.bloom)
    scratch.splice(0).forEach((t) => t.destroy())
  }
  const clock = new Float32Array(2)
  let dirty = true,
    night = false,
    phase = 0,
    last = 0
  function tick(t: number) {
    if (stopped) return
    if (dirty) {
      compose()
      dirty = false
    }
    phase = Math.min(1, Math.max(0, phase + ((night ? 1 : -1) * (t - last)) / 650))
    last = t
    clock[0] = phase * phase * (3 - 2 * phase)
    clock[1] = frozen ? 0 : t * 0.001
    queue.writeBuffer(uniform, 22 * 4, clock)
    const encoder = device.createCommandEncoder()
    fullscreen(encoder, context!.getCurrentTexture().createView(), final, finalGroup)
    queue.submit([encoder.finish()])
    requestAnimationFrame(tick)
  }
  addEventListener('resize', () => {
    dirty = true
  })
  const toggle = () => {
    night = !night
  }
  addEventListener('keydown', (e) => {
    if (e.code === 'KeyT' && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) toggle()
  })
  canvas.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch' && e.isPrimary) toggle()
  })
  if (!stopped) {
    requestAnimationFrame(tick)
    status.remove()
  }
}
main().catch((e) => {
  status.textContent = String(e)
  console.error(e)
})
