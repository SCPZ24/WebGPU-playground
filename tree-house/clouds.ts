import code from './clouds.wgsl?raw'

// Trace each cloud silhouette just once. The two array layers store sunset
// and overhead illumination at the same samples, not final RGB colors.
export async function makeSky(device: GPUDevice) {
  const module = device.createShaderModule({code})
  const create = (entryPoint:string) => device.createComputePipelineAsync({layout:'auto',compute:{module,entryPoint}})
  const [bank,deck] = await Promise.all([create('build'),create('overhead')])
  const size = 128
  const noise = device.createTexture({dimension:'3d',size:[size,size,size],format:'r8unorm',
    usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})
  const field = new Uint8Array(size**3)
  let seed = 4312
  for (let i=0; i<field.length; i++) {
    seed = (Math.imul(1664525,seed)+1013904223)>>>0
    field[i] = seed>>>24
  }
  device.queue.writeTexture({texture:noise},field,{bytesPerRow:size,rowsPerImage:size},[size,size,size])
  const repeat = device.createSampler({minFilter:'linear',magFilter:'linear',addressModeU:'repeat',addressModeV:'repeat',addressModeW:'repeat'})
  function bake(pipeline:GPUComputePipeline,width:number,height:number) {
    const map = device.createTexture({size:[width,height,2],format:'rgba8unorm',usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING})
    const bindings = device.createBindGroup({layout:pipeline.getBindGroupLayout(0),entries:[
      {binding:0,resource:noise.createView()},{binding:1,resource:repeat},{binding:2,resource:map.createView()},
    ]})
    const cmd = device.createCommandEncoder()
    const pass = cmd.beginComputePass()
    pass.setPipeline(pipeline); pass.setBindGroup(0,bindings); pass.dispatchWorkgroups(width/8,height/8); pass.end()
    device.queue.submit([cmd.finish()])
    return map.createView()
  }
  return [bake(bank,3072,2048),repeat,noise.createView(),bake(deck,1792,1792)] as const
}
