import { mat4, vec3 } from 'wgpu-matrix'
import { loadHouse, vertexLayout } from './house'
import { makeSky } from './clouds'
import common from './globals.wgsl?raw'
import source from './scene.wgsl?raw'
import skyShader from './sky.wgsl?raw'
import post from './post.wgsl?raw'

const canvas = document.querySelector('canvas')!
const message = document.querySelector('output')!
const timeButton = document.querySelector<HTMLButtonElement>('#time')!
function fail(error: unknown) {
  console.error(error)
  message.hidden = false
  message.textContent = String(error)
}

const params = new URLSearchParams(location.search)
const stage = Number(params.get('stage') ?? 0)
const home = { yaw: 1.035, pitch: .018, distance: 5.94 }
const view = {...home}
const arrowKeys = new Set<string>()
let velYaw = 0, velPitch = 0, velZoom = 0
let paused = params.has('freeze') || matchMedia('(prefers-reduced-motion: reduce)').matches
let original = false, dirty = true, noon = false
function toggleTime() {
  noon = !noon
  original = false
  dirty = true
  timeButton.setAttribute('aria-pressed',String(noon))
  timeButton.title = noon ? '切换到黄昏 (T)' : '切换到正午 (T)'
}
timeButton.onclick = e => {
  toggleTime()
  if (e.detail > 0) timeButton.blur() // keep Space bound to pause after a pointer click
}
function reset() { Object.assign(view,home); velYaw = 0; velPitch = 0; velZoom = 0; dirty = true }
const clamp = (x:number, lo:number, hi:number) => Math.min(hi,Math.max(lo,x))
canvas.onpointerdown = e => canvas.setPointerCapture(e.pointerId)
canvas.onpointermove = e => {
  if (!canvas.hasPointerCapture(e.pointerId)) return
  velYaw = 0; velPitch = 0
  view.yaw -= e.movementX*.005
  view.pitch = clamp(view.pitch+e.movementY*.004,-.75,.95)
  dirty = true
}
canvas.onwheel = e => {
  e.preventDefault()
  const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY
  velZoom = clamp(velZoom + delta * .0035, -1.2, 1.2)
}
canvas.ondblclick = reset
const arrows = new Set(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'])
window.onkeydown = e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (arrows.has(e.code)) {
    e.preventDefault()
    arrowKeys.add(e.code)
    return
  }
  if (e.repeat) return
  if (e.code==='KeyR') reset()
  if (e.code==='KeyB') original = !original
  if (e.code==='KeyT') toggleTime()
  if (e.code==='Space' && e.target!==timeButton) paused = !paused
  dirty = true
}
window.onkeyup = e => { arrowKeys.delete(e.code) }
window.onblur = () => { arrowKeys.clear() }
document.addEventListener('visibilitychange', () => { if (document.hidden) arrowKeys.clear() })

async function start() {
  const adapter = await navigator.gpu?.requestAdapter()
  if (!adapter) throw Error('请使用支持 WebGPU 的浏览器打开 localhost 页面')
  const device = await adapter.requestDevice()
  device.onuncapturederror = e => fail(e.error.message)
  device.lost.then(info => fail('WebGPU 设备断开，请刷新页面。'+info.message))
  const ctx = canvas.getContext('webgpu')!
  const format = navigator.gpu.getPreferredCanvasFormat()
  ctx.configure({device,format,alphaMode:'opaque'})
  const model = loadHouse(device)
  const uniform = device.createBuffer({size:256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})
  const linear = device.createSampler({magFilter:'linear',minFilter:'linear'})
  const compare = device.createSampler({compare:'less-equal',magFilter:'linear',minFilter:'linear'})
  const samples = 4, hdr = 'rgba16float'
  const module = device.createShaderModule({code:common+source+skyShader})
  const screen = device.createShaderModule({code:common+post})
  function pipeline(v:string, f?:string, fullscreen=false) {
    const mesh = v==='house' || v==='shadow'
    const shader = fullscreen ? screen : module
    const add: GPUBlendComponent = {srcFactor:'one',dstFactor:'one'}
    const blend = v==='mote' ? {color:add,alpha:add} : undefined
    return device.createRenderPipelineAsync({
      label:f??v, layout:'auto', vertex:{module:shader,entryPoint:v,buffers:mesh?[vertexLayout]:[]},
      fragment:f ? {module:shader,entryPoint:f,targets:[{format:f==='finish'?format:hdr,blend}]} : undefined,
      depthStencil:fullscreen ? undefined : {format:'depth32float',depthCompare:'less-equal',depthWriteEnabled:mesh},
      multisample:{count:fullscreen || !f?1:samples},
    })
  }
  const [depth,paint,sky,finish,bright,blur,sparks,draw,clouds] = await Promise.all([
    pipeline('shadow'),pipeline('house','paint'),pipeline('quad','sky'),pipeline('quad','finish',true),
    pipeline('quad','bright',true),pipeline('quad','blur',true),pipeline('mote','pollen'),model,makeSky(device),
  ])
  function group(p:GPURenderPipeline,...resources:GPUBindingResource[]) {
    return device.createBindGroup({layout:p.getBindGroupLayout(0),entries:resources.map((resource,binding)=>({resource,binding}))})
  }
  function texture(width:number,height:number,format:GPUTextureFormat,count=1) {
    return device.createTexture({size:[width,height],format,sampleCount:count,
      usage:GPUTextureUsage.RENDER_ATTACHMENT | (count===1 ? GPUTextureUsage.TEXTURE_BINDING : 0)})
  }
  const sunlight = texture(3072,3072,'depth32float')
  const globals = {buffer:uniform}
  const shadowGroup = group(depth,globals)
  const modelGroup = group(paint,globals,sunlight.createView(),compare)
  const sparkGroup = group(sparks,globals)
  const skyGroup = group(sky,globals,...clouds)
  const up = [0,1,0]
  function polar(a:number,b:number,r:number) { return vec3.create(r*Math.sin(a)*Math.cos(b),r*Math.sin(b),r*Math.cos(a)*Math.cos(b)) }
  // Frame the sun in the sky independently of the key that sculpts the facade.
  const sunset = polar(home.yaw+Math.PI-.314,-.021,1)
  const duskKey = polar(home.yaw+Math.PI-1.21,.34,1)
  const noonKey = polar(home.yaw+1.02,1.025,1)
  const u = new Float32Array(64)
  u[59]=home.yaw; u[62]=stage
  let shadowNoon: boolean | undefined
  function updateLight(portrait:number, halfViewHeight:number) {
    // Keep the noon sun in the upper sky as the vertical field widens on phones.
    const altitude = Math.min(.43,Math.atan(halfViewHeight*.742)-home.pitch)
    const sun = noon ? polar(home.yaw+Math.PI-.283+.105*portrait,altitude,1) : sunset
    u.set(sun,52); u[61]=Number(noon)
    if (shadowNoon===noon) return
    const key = noon ? noonKey : duskKey
    const light = mat4.multiply(mat4.ortho(-2,2,-2,2,.1,8),mat4.lookAt(vec3.mulScalar(key,4),[0,0,0],up))
    u.set(light,32); u.set(key,56)
  }

  let targets: GPUTexture[] = [], postGroup: GPUBindGroup, filters: GPUBindGroup[]
  let last = 0, camLast = 0, time = 0
  function frame(now:number) {
    requestAnimationFrame(frame)
    const camDt = camLast ? Math.min(.05, Math.max(0, (now - camLast) * .001)) : 0
    camLast = now
    const inputX = Number(arrowKeys.has('ArrowRight')) - Number(arrowKeys.has('ArrowLeft'))
    const inputY = Number(arrowKeys.has('ArrowUp')) - Number(arrowKeys.has('ArrowDown'))
    if (inputX || inputY || Math.abs(velYaw) > 1e-4 || Math.abs(velPitch) > 1e-4 || Math.abs(velZoom) > 1e-4) {
      const blend = 1 - Math.exp(-camDt * 3.5)
      velYaw += (inputX * .17 - velYaw) * blend
      velPitch += (inputY * .11 - velPitch) * blend
      if (!inputX && Math.abs(velYaw) < 1e-4) velYaw = 0
      if (!inputY && Math.abs(velPitch) < 1e-4) velPitch = 0
      view.yaw += velYaw * camDt
      const nextPitch = clamp(view.pitch + velPitch * camDt, -.75, .95)
      if (nextPitch === -.75 || nextPitch === .95) velPitch = 0
      view.pitch = nextPitch
      if (Math.abs(velZoom) > 1e-4) {
        const nextDist = clamp(view.distance * Math.exp(velZoom * camDt), 2.2, 10)
        if (nextDist === 2.2 || nextDist === 10) velZoom = 0
        view.distance = nextDist
        velZoom *= Math.exp(-camDt * 4.5)
        if (Math.abs(velZoom) < 1e-4) velZoom = 0
      }
      dirty = true
    }
    const scale = Math.min(devicePixelRatio,2400/Math.max(innerWidth,innerHeight))
    const w = Math.max(1,Math.round(innerWidth*scale)), h = Math.max(1,Math.round(innerHeight*scale))
    // One MSAA color/depth pair, one resolved HDR image and three glow levels.
    if (!targets.length || canvas.width!==w || canvas.height!==h) {
      canvas.width=w; canvas.height=h
      targets.forEach(t=>t.destroy())
      targets=[texture(w,h,hdr,samples),texture(w,h,'depth32float',samples),texture(w,h,hdr)]
      for (const scale of [4,12,36]) targets.push(texture(Math.ceil(w/scale),Math.ceil(h/scale),hdr))
      const [scene,small,medium,large]=targets.slice(2).map(t=>t.createView())
      filters=[group(bright,linear,scene),group(blur,linear,small),group(blur,linear,medium)]
      postGroup=group(finish,globals,scene,linear,small,medium,large)
      dirty=true
    }
    if (!dirty && (paused || original || now-last<32)) return
    if (!paused && !original) time += Math.min(.05,(now-last)*.001)
    last = now; dirty = false
    const aspect=w/h, focus=[.04,.05,0]
    const eye=vec3.add(focus,polar(view.yaw,view.pitch,view.distance))
    // An off-axis frustum leaves room for the sunset without rotating the house.
    const halfViewHeight=.312*Math.max(1,1.125/aspect)
    const projection=mat4.perspective(2*Math.atan(halfViewHeight),aspect,.05,40)
    projection[8]=clamp((aspect-.94)*.3,0,.23)
    const vp=mat4.multiply(projection,mat4.lookAt(eye,focus,up))
    u[60]=clamp((1.125-aspect)*2,0,1)
    updateLight(u[60],halfViewHeight)
    u.set(vp); u.set(mat4.inverse(vp),16); u.set(eye,48); u[51]=time; u[55]=Number(original)
    device.queue.writeBuffer(uniform,0,u)
    const cmd = device.createCommandEncoder()
    const hideGarden = stage>=1 && stage<=3
    // Reuse the static depth texture. A time switch only needs one new shadow pass.
    if (shadowNoon!==noon) {
      const shadow=cmd.beginRenderPass({colorAttachments:[],depthStencilAttachment:{
        view:sunlight.createView(),depthLoadOp:'clear',depthClearValue:1,depthStoreOp:'store',
      }})
      shadow.setPipeline(depth); shadow.setBindGroup(0,shadowGroup); draw(shadow,hideGarden); shadow.end()
      shadowNoon=noon
    }
    const scene=cmd.beginRenderPass({colorAttachments:[{view:targets[0].createView(),resolveTarget:targets[2].createView(),loadOp:'clear',storeOp:'discard'}],
      depthStencilAttachment:{view:targets[1].createView(),depthLoadOp:'clear',depthClearValue:1,depthStoreOp:'discard'}})
    scene.setPipeline(paint); scene.setBindGroup(0,modelGroup); draw(scene,original || hideGarden)
    scene.setPipeline(sky); scene.setBindGroup(0,skyGroup); scene.draw(3)
    if (!original && !noon && (stage===0 || stage>=4)) {
      scene.setPipeline(sparks); scene.setBindGroup(0,sparkGroup); scene.draw(6,186)
    }
    scene.end()
    if (!original && (stage===0 || stage>=5)) {
      filters.forEach((bindings,i)=>{
        const filter=cmd.beginRenderPass({colorAttachments:[{view:targets[i+3].createView(),loadOp:'clear',storeOp:'store'}]})
        filter.setPipeline(i===0?bright:blur); filter.setBindGroup(0,bindings); filter.draw(3); filter.end()
      })
    }
    const out=cmd.beginRenderPass({colorAttachments:[{view:ctx.getCurrentTexture().createView(),loadOp:'clear',storeOp:'store'}]})
    out.setPipeline(finish); out.setBindGroup(0,postGroup); out.draw(3); out.end()
    device.queue.submit([cmd.finish()])
  }
  message.hidden=true
  timeButton.hidden=stage>0
  requestAnimationFrame(frame)
}
start().catch(fail)
