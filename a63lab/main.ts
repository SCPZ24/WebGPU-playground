import { loadScene, layout } from './scene'
import common from './common.wgsl?raw'
import paint from './paint.wgsl?raw'
import sky from './sky.wgsl?raw'
import lake from './lake.wgsl?raw'
import light from './light.wgsl?raw'

const canvas = document.querySelector('canvas')!
const message = document.querySelector('output')!
function fail(e: unknown) {
  console.error(e)
  delete document.body.dataset.ready
  document.body.dataset.error = 'true'
  message.textContent = String(e)
}

async function main() {
  const adapter = await navigator.gpu?.requestAdapter()
  if (!adapter) throw Error('未能启用 WebGPU。请用开启硬件加速的新版 Chrome 或 Edge 访问 localhost。')
  const device = await adapter.requestDevice()
  device.lost.then(info => fail(`GPU: ${info.message}`))
  device.addEventListener('uncapturederror', e => fail(e.error.message))
  const ctx = canvas.getContext('webgpu')!
  const format = navigator.gpu.getPreferredCanvasFormat()
  ctx.configure({device, format, alphaMode: 'opaque'})
  const hdr = 'rgba16float'
  const frame = device.createBuffer({size: 48, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST})
  const linear = device.createSampler({minFilter: 'linear', magFilter: 'linear'})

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
    pipeline(paint,'fs',hdr,4), pipeline(paint,'fs'), pipeline(lake,'composite'),
    pipeline(light,'down'), pipeline(light,'finish',format), pipeline(paint,'castShadow'),
  ])
  const shadow = target(2048,2048,'depth24plus')
  const compare = device.createSampler({compare:'less-equal', magFilter:'linear', minFilter:'linear'})
  // firstInstance selects camera (0), mirrored camera (1), or light (2) in paint.wgsl.
  function renderer(pipeline: GPURenderPipeline, instance: 0 | 1 | 2) {
    const groups = scene.layers.map(({view}) => bind(pipeline,{buffer:frame},linear,view))
    const lightGroup = pipeline === cast ? null : device.createBindGroup({layout:pipeline.getBindGroupLayout(1),
      entries:[{binding:0,resource:shadow.createView()},{binding:1,resource:compare}]})
    return (cmd: GPUCommandEncoder, depth: GPUTexture, color?: GPUTexture, resolve?: GPUTexture) => {
      const pass = cmd.beginRenderPass({colorAttachments:color ? [{view:color.createView(), resolveTarget:resolve?.createView(),
        loadOp:'clear',storeOp: resolve ? 'discard' : 'store'}] : [],
        depthStencilAttachment:{view:depth.createView(),depthLoadOp:'clear',depthStoreOp:color ? 'discard' : 'store',depthClearValue:1}})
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
  const drawScene = renderer(model,0), drawMirror = renderer(mirror,1), drawShadow = renderer(cast,2)
  function setup(w: number,h: number) {
    canvas.width = w
    canvas.height = h
    const depth = target(w,h,'depth24plus',4), msaa = target(w,h,hdr,4), village = target(w,h)
    const reflection = target(w/2,h/2), mirrorDepth = target(w/2,h/2,'depth24plus')
    const waterGroup = bind(composite,{buffer:frame},linear,background.view,reflection.createView(),village.createView())
    const combined = target(w,h)
    const bloom = device.createTexture({size:[w/2,h/2],format:hdr,mipLevelCount:5,
      usage:GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT})
    const levels = Array.from({length:5},(_,baseMipLevel)=>bloom.createView({baseMipLevel,mipLevelCount:1}))
    const reductions = levels.map((_,i)=>bind(down,{buffer:frame},linear,levels[i-1] ?? combined.createView()))
    const finalGroup = bind(finish,{buffer:frame},linear,combined.createView(),bloom.createView())
    return {
      render() {
        const cmd = device.createCommandEncoder()
        background.update(cmd,dusk)
        drawShadow(cmd,shadow)
        drawMirror(cmd,mirrorDepth,reflection)
        drawScene(cmd,depth,msaa,village)
        screen(cmd,combined.createView(),composite,waterGroup)
        levels.forEach((level,i)=>screen(cmd,level,down,reductions[i]))
        screen(cmd,ctx.getCurrentTexture().createView(),finish,finalGroup)
        device.queue.submit([cmd.finish()])
      },
      destroy() { [depth,msaa,village,reflection,mirrorDepth,combined,bloom].forEach(t=>t.destroy()) },
    }
  }
  let previous = 0, seconds = 0, paused = false, mode = 0, dirty = true
  let dusk = Number(new URLSearchParams(location.search).has('dusk'))
  let targets: ReturnType<typeof setup>
  function resize() {
    const {clientWidth, clientHeight} = canvas
    const scale = Math.min(devicePixelRatio, 2560 / Math.max(clientWidth, clientHeight))
    const pixels = (x:number) => Math.max(32,2*Math.round(x*scale/2))
    targets?.destroy()
    targets = setup(pixels(clientWidth),pixels(clientHeight))
    dirty = true
  }
  window.addEventListener('resize', resize)
  resize()
  window.addEventListener('keydown', e => {
    if (e.repeat) return
    if (e.code === 'Space') paused = !paused
    if (e.code === 'KeyB') { mode = 1-mode; dirty = true }
    if (e.code === 'KeyT') { dusk = 1-dusk; dirty = true }
    if (e.code === 'KeyF') {
      if (document.fullscreenElement) document.exitFullscreen()
      else document.documentElement.requestFullscreen()
    }
  })
  function draw(now: number) {
    if (document.body.dataset.error) return
    if (!paused && previous) seconds += Math.min((now-previous)*.001, .1)
    previous = now
    if (!paused || dirty) {
      const w = canvas.width, h = canvas.height
      // Open the gate towards the water on portrait screens. A little anamorphic
      // compression on wide displays preserves the sun and the island shoreline.
      const scale = Math.min(1, Math.max(.77, w/h + .3))
      const sx = Math.max(1,scale*16/9*h/w)
      const sy = Math.min(1.185,Math.max(scale,w/h*.52))
      device.queue.writeBuffer(frame, 0, new Float32Array([w,h,seconds,mode,sx,sy,.5,Math.min(.5,.5*sy),dusk]))
      targets.render()
      dirty = false
      if (!document.body.dataset.ready) document.body.dataset.ready = 'true'
    }
    requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
}
main().catch(fail)
