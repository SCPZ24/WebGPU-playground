import clouds from './clouds.wgsl?raw'

export async function cloudBank(device: GPUDevice) {
  const module = device.createShaderModule({ code: clouds })
  const pipeline = await device.createComputePipelineAsync({
    layout: 'auto',
    compute: { module, entryPoint: 'bake' },
  })
  const field = device.createTexture({
    size: [64, 64, 64],
    dimension: '3d',
    format: 'r8unorm',
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
  })
  let seed = 9176
  const noise = Uint8Array.from(
    { length: 64 ** 3 },
    () => (seed = (Math.imul(seed, 1664525) + 1013904223) | 0) >>> 24,
  )
  device.queue.writeTexture({ texture: field }, noise, { bytesPerRow: 64, rowsPerImage: 64 }, [64, 64, 64])
  const bank = device.createTexture({
    size: [2560, 1024],
    format: 'rgba8unorm',
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
  })
  const sampler = device.createSampler({
    magFilter: 'linear',
    minFilter: 'linear',
    addressModeU: 'repeat',
    addressModeV: 'repeat',
    addressModeW: 'repeat',
  })
  const cmd = device.createCommandEncoder()
  const pass = cmd.beginComputePass()
  pass.setPipeline(pipeline)
  pass.setBindGroup(
    0,
    device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: field.createView() },
        { binding: 1, resource: sampler },
        { binding: 2, resource: bank.createView() },
      ],
    }),
  )
  pass.dispatchWorkgroups(bank.width / 8, bank.height / 8)
  pass.end()
  device.queue.submit([cmd.finish()])
  field.destroy()
  return bank
}
