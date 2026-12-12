import { loadScene, layout } from './scene'
import common from './common.wgsl?raw'
import paint from './paint.wgsl?raw'
import sky from './sky.wgsl?raw'
import lake from './lake.wgsl?raw'
import light from './light.wgsl?raw'

const canvas = document.querySelector('canvas')!
const message = document.querySelector('output')!
const toast = document.querySelector<HTMLElement>('#toast')
let toastTimer = 0
function showToast(text: string) {
  if (!toast) return
  toast.textContent = text
  toast.dataset.show = 'true'
  clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => delete toast.dataset.show, 1800)
}
function fail(e: unknown) {
  console.error(e)
  delete document.body.dataset.ready
  document.body.dataset.error = 'true'
  message.textContent = String(e)
}

async function main() {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'low-power' })
  if (!adapter) throw Error('未能启用 WebGPU。请用开启硬件加速的新版 Chrome 或 Edge 访问 localhost。')
  const hasPackedHdr = adapter.features.has('rg11b10ufloat-renderable')
  const device = await adapter.requestDevice(
    hasPackedHdr ? { requiredFeatures: ['rg11b10ufloat-renderable'] } : undefined,
  )
  device.lost.then(info => fail(`GPU: ${info.message}`))
  device.addEventListener('uncapturederror', e => fail(e.error.message))
  const ctx = canvas.getContext('webgpu')!
  const format = navigator.gpu.getPreferredCanvasFormat()
  ctx.configure({device, format, alphaMode: 'opaque'})
  const hdr: GPUTextureFormat = 'rgba16float'
  const packHdr: GPUTextureFormat = hasPackedHdr ? 'rg11b10ufloat' : hdr
  const frame = device.createBuffer({size: 48, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST})
  const frameData = new Float32Array(12)
  const linear = device.createSampler({minFilter: 'linear', magFilter: 'linear', mipmapFilter: 'linear'})

  function pipeline(source: string, entryPoint: string, target: GPUTextureFormat = hdr, samples = 1) {
    const module = device.createShaderModule({label: entryPoint, code: common+'\n'+source})
    const model = entryPoint === 'fs' || entryPoint === 'castShadow'
    return device.createRenderPipelineAsync({
      label: entryPoint, layout: 'auto', multisample: {count: samples},
      vertex: {module, entryPoint: model ? 'vs' : 'fullscreen', buffers: model ? [layout] : []},
      fragment: {module, entryPoint, targets: entryPoint === 'castShadow' ? [] : [{format: target}]},
      depthStencil: model ? {format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less-equal',
        depthBiasSlopeScale: entryPoint === 'castShadow' ? 2 : 0} : undefined,
    })
  }
  function bind(p: GPURenderPipeline, ...resources: GPUBindingResource[]) {
    return device.createBindGroup({layout: p.getBindGroupLayout(0),
      entries: resources.map((resource,binding) => ({resource,binding}))})
  }
  function target(w: number, h: number, type: GPUTextureFormat = hdr, sampleCount = 1) {
    return device.createTexture({size:[w,h], format:type, sampleCount,
      usage: GPUTextureUsage.RENDER_ATTACHMENT | (sampleCount === 1 ? GPUTextureUsage.TEXTURE_BINDING : 0)})
  }
  function screen(cmd: GPUCommandEncoder, dest: GPUTextureView, pipeline: GPURenderPipeline, group: GPUBindGroup) {
    const pass = cmd.beginRenderPass({colorAttachments:[{view:dest, loadOp:'clear', storeOp:'store'}]})
    pass.setPipeline(pipeline)
    pass.setBindGroup(0, group)
    pass.draw(3)
    pass.end()
  }
  async function makeSky() {
    const p = await pipeline(sky, 'sky')
    const noise = device.createTexture({size:[128,128,128], dimension:'3d',format:'r8unorm',
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST})
    const bytes = new Uint8Array(128**3)
    let seed = 1087
    for (let i=0; i<bytes.length; i++) {
      seed = (Math.imul(seed,1664525)+1013904223)>>>0
      bytes[i] = seed>>>24
    }
    device.queue.writeTexture({texture:noise}, bytes, {bytesPerRow:128,rowsPerImage:128},[128,128,128])
    const repeat = device.createSampler({minFilter:'linear',magFilter:'linear',
      addressModeU:'repeat',addressModeV:'repeat',addressModeW:'repeat'})
    const group = bind(p,{buffer:frame},repeat,noise.createView())
    const view = target(2304,1296).createView()
    let cached = -1
    return {view, update(cmd: GPUCommandEncoder, dusk: number) {
      if (cached === dusk) return
      screen(cmd,view,p,group)
      cached = dusk
    }}
  }
  const [scene, background, model, mirror, composite, down, finish, cast] = await Promise.all([
    loadScene(device, n => { if (!document.body.dataset.error) message.textContent = `正在铺开手绘图层  ·  ${n}%` }), makeSky(),
    pipeline(paint,'fs',hdr,4), pipeline(paint,'fs',hdr,1), pipeline(lake,'composite',packHdr),
    pipeline(light,'down',packHdr), pipeline(light,'finish',format), pipeline(paint,'castShadow'),
  ])
  const shadow = target(2048,2048,'depth24plus')
  const shadowView = shadow.createView()
  const compare = device.createSampler({compare:'less-equal', magFilter:'linear', minFilter:'linear'})
  let shadowCached = -1
  // firstInstance selects camera (0), mirrored camera (1), or light (2) in paint.wgsl.
  function renderer(pipeline: GPURenderPipeline, instance: 0 | 1 | 2) {
    const groups = scene.layers.map(({view}) => bind(pipeline,{buffer:frame},linear,view))
    const lightGroup = pipeline === cast ? null : device.createBindGroup({layout:pipeline.getBindGroupLayout(1),
      entries:[{binding:0,resource:shadowView},{binding:1,resource:compare}]})
    return (cmd: GPUCommandEncoder, depthView: GPUTextureView, colorView?: GPUTextureView, resolveView?: GPUTextureView) => {
      const pass = cmd.beginRenderPass({colorAttachments:colorView ? [{view:colorView, resolveTarget:resolveView,
        loadOp:'clear',storeOp: resolveView ? 'discard' : 'store'}] : [],
        depthStencilAttachment:{view:depthView,depthLoadOp:'clear',depthStoreOp:colorView ? 'discard' : 'store',depthClearValue:1}})
      pass.setPipeline(pipeline)
      if (lightGroup) pass.setBindGroup(1,lightGroup)
      pass.setVertexBuffer(0,scene.vertex)
      pass.setIndexBuffer(scene.index,'uint32')
      scene.layers.forEach(({first,count}, i) => {
        pass.setBindGroup(0, groups[i])
        pass.drawIndexed(count,1,first,0,instance)
      })
      pass.end()
    }
  }
  const drawScene = renderer(model,0), drawScene1x = renderer(mirror,0)
  const drawMirror = renderer(mirror,1), drawShadow = renderer(cast,2)
  function setup(w: number, h: number, low: boolean) {
    canvas.width = w
    canvas.height = h
    const samples = low ? 1 : 4
    const depth = target(w,h,'depth24plus',samples)
    const msaa = low ? null : target(w,h,hdr,4)
    const village = target(w,h,hdr,1)
    const refDiv = low ? 4 : 2
    const refW = Math.max(16, w / refDiv), refH = Math.max(16, h / refDiv)
    const reflection = target(refW,refH,hdr,1), mirrorDepth = target(refW,refH,'depth24plus',1)
    const depthView = depth.createView()
    const msaaView = msaa?.createView()
    const villageView = village.createView()
    const reflectionView = reflection.createView()
    const mirrorDepthView = mirrorDepth.createView()
    const waterGroup = bind(composite,{buffer:frame},linear,background.view,reflectionView,villageView)
    const combined = target(w,h,packHdr,1)
    const combinedView = combined.createView()
    const bloom = device.createTexture({size:[w/2,h/2],format:packHdr,mipLevelCount:5,
      usage:GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT})
    const levels = Array.from({length:5},(_,baseMipLevel)=>bloom.createView({baseMipLevel,mipLevelCount:1}))
    const reductions = levels.map((_,i)=>bind(down,{buffer:frame},linear,levels[i-1] ?? combinedView))
    const finalGroup = bind(finish,{buffer:frame},linear,combinedView,bloom.createView())
    const owned = [depth,village,reflection,mirrorDepth,combined,bloom]
    if (msaa) owned.push(msaa)
    return {
      render() {
        const cmd = device.createCommandEncoder()
        background.update(cmd,dusk)
        if (shadowCached !== dusk) {
          drawShadow(cmd,shadowView)
          shadowCached = dusk
        }
        drawMirror(cmd,mirrorDepthView,reflectionView)
        if (msaaView) drawScene(cmd,depthView,msaaView,villageView)
        else drawScene1x(cmd,depthView,villageView)
        screen(cmd,combinedView,composite,waterGroup)
        levels.forEach((level,i)=>screen(cmd,level,down,reductions[i]))
        screen(cmd,ctx.getCurrentTexture().createView(),finish,finalGroup)
        device.queue.submit([cmd.finish()])
      },
      destroy() { owned.forEach(t=>t.destroy()) },
    }
  }
  const LOW_FPS_INTERVAL = 1000 / 15
  const params = new URLSearchParams(location.search)
  let previous = 0, lastRender = 0, seconds = 0, paused = false, mode = 0, dirty = true, rafId = 0
  let dusk = Number(params.has('dusk'))
  let lowPower = params.has('low')
  let targets: ReturnType<typeof setup>
  function kick() {
    if (!rafId && !document.hidden && !document.body.dataset.error) {
      rafId = requestAnimationFrame(draw)
    }
  }
  function resize() {
    const {clientWidth, clientHeight} = canvas
    const maxDim = lowPower ? 1600 : 2560
    const maxDpr = lowPower ? 1.25 : devicePixelRatio
    const scale = Math.min(devicePixelRatio, maxDpr, maxDim / Math.max(clientWidth, clientHeight))
    const pixels = (x:number) => Math.max(32, 4 * Math.round(x * scale / 4))
    targets?.destroy()
    targets = setup(pixels(clientWidth), pixels(clientHeight), lowPower)
    dirty = true
    kick()
  }
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      previous = 0
      lastRender = 0
      if (!paused || dirty) kick()
    }
  })
  resize()
  window.addEventListener('keydown', e => {
    if (e.repeat) return
    if (e.code === 'Space') {
      paused = !paused
      if (!paused) { previous = 0; kick() }
    }
    if (e.code === 'KeyB') { mode = 1-mode; dirty = true; kick() }
    if (e.code === 'KeyT') { dusk = 1-dusk; dirty = true; kick() }
    if (e.code === 'KeyP') {
      lowPower = !lowPower
      lastRender = 0
      resize()
      showToast(lowPower ? '低功耗模式 · 15 FPS · 关闭 MSAA' : '高画质模式 · 4× MSAA')
    }
    if (e.code === 'KeyF') {
      if (document.fullscreenElement) document.exitFullscreen()
      else document.documentElement.requestFullscreen()
    }
  })
  function draw(now: number) {
    rafId = 0
    if (document.body.dataset.error || document.hidden) return
    const due = !lowPower || dirty || !lastRender || now - lastRender >= LOW_FPS_INTERVAL
    if (due && (!paused || dirty)) {
      if (!paused && previous) seconds += Math.min((now - previous) * .001, .1)
      previous = now
      lastRender = now
      const w = canvas.width, h = canvas.height
      // Open the gate towards the water on portrait screens. A little anamorphic
      // compression on wide displays preserves the sun and the island shoreline.
      const scale = Math.min(1, Math.max(.77, w/h + .3))
      const sx = Math.max(1,scale*16/9*h/w)
      const sy = Math.min(1.185,Math.max(scale,w/h*.52))
      frameData[0] = w
      frameData[1] = h
      frameData[2] = seconds
      frameData[3] = mode
      frameData[4] = sx
      frameData[5] = sy
      frameData[6] = .5
      frameData[7] = Math.min(.5, .5 * sy)
      frameData[8] = dusk
      frameData[9] = lowPower ? 1 : 0
      device.queue.writeBuffer(frame, 0, frameData)
      targets.render()
      dirty = false
      if (!document.body.dataset.ready) document.body.dataset.ready = 'true'
    }
    if (!paused || dirty) rafId = requestAnimationFrame(draw)
  }
  kick()
}
main().catch(fail)
