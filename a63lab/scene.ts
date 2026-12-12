import { mat4, vec3 } from 'wgpu-matrix'
import url from './blender-4.3-splash.glb?url'

// The splash file stores individual paintings in 7680×4320 transparent sheets.
// Bounds of the ink (plus a gutter), in source pixels. Don't allocate 11 8K GPU textures.
const crops = [
  [3570, 1070, 6120, 2710], [0, 0, 1400, 1400], [1800, 700, 5300, 3720],
  [0, 0, 7680, 4320], [820, 2870, 5540, 3950], [30, 1190, 6230, 3460],
  [1810, 3000, 5120, 3910], [2850, 480, 6240, 3400], [270, 1500, 4530, 3200],
  [1810, 1340, 5120, 3910], [200, 260, 7330, 3900], [0, 2020, 7420, 4270],
]

type Node = { mesh?: number; children?: number[]; rotation?: number[]; translation?: number[]; scale?: number[] }
type Primitive = { material?: number; indices: number; attributes: Record<string, number> }
type Splash = {
  scenes: { nodes: number[] }[]; nodes: Node[]; meshes: { primitives: Primitive[] }[]
  materials: { emissiveTexture?: { index: number; texCoord?: number } }[]
  textures: { source: number }[]; images: { bufferView: number; mimeType: string; extras?: { scale?: number } }[]
  accessors: { bufferView: number; count: number }[]; bufferViews: { byteOffset?: number; byteLength: number }[]
}

export const layout: GPUVertexBufferLayout = {
  arrayStride: 36, attributes: [
    { shaderLocation: 0, offset: 0, format: 'float32x3' },
    { shaderLocation: 1, offset: 12, format: 'float32x3' },
    { shaderLocation: 2, offset: 24, format: 'float32x2' },
    { shaderLocation: 3, offset: 32, format: 'float32' },
  ],
}

// Asset-specific reader: packed float attributes, u16 indices, TRS nodes, one BIN chunk.
export async function loadScene(device: GPUDevice, onProgress: (n: number) => void) {
  const response = await fetch(url)
  if (!response.ok) throw Error(`GLB: ${response.status}`)
  const file = await response.arrayBuffer()
  const length = new DataView(file).getUint32(12, true)
  const glb: Splash = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 20, length)))
  function start(view: number) { return 28 + length + (glb.bufferViews[view].byteOffset ?? 0) }
  function floats(id: number, size: number) {
    const a = glb.accessors[id]
    return new Float32Array(file, start(a.bufferView), a.count * size)
  }
  const vertices: number[] = []
  const batches = glb.images.map(() => [] as number[])
  function visit(id: number, parent: ReturnType<typeof mat4.identity>) {
    const n = glb.nodes[id]
    const world = mat4.translate(parent, n.translation ?? [0, 0, 0])
    if (n.rotation) mat4.multiply(world, mat4.fromQuat(n.rotation), world)
    if (n.scale) mat4.scale(world, n.scale, world)
    for (const child of n.children ?? []) visit(child, world)
    if (n.mesh === undefined) return
    const normal = mat4.transpose(mat4.inverse(world))
    for (const p of glb.meshes[n.mesh].primitives) {
      const m = p.material
      // Ignore Blender helpers, duplicate rigs and the old painted cyclorama.
      if (m === undefined || [7, 8, 53, 55].includes(m)) continue
      const paint = glb.materials[m].emissiveTexture
      if (!paint && m !== 3) continue
      const layer = paint ? glb.textures[paint.index].source : 1
      const [x, y, r, b] = crops[layer]
      const a = p.attributes
      const pos = floats(a.POSITION, 3), normals = floats(a.NORMAL, 3)
      const uv = floats(a[`TEXCOORD_${paint?.texCoord ?? 0}`], 2)
      const base = vertices.length / 9
      for (let i = 0; i < pos.length / 3; ++i) {
        const xyz = vec3.transformMat4(pos.subarray(3*i, 3*i+3), world)
        const dir = vec3.normalize(vec3.transformMat4Upper3x3(normals.subarray(3*i, 3*i+3), normal))
        const u = uv[2*i], v = uv[2*i+1]
        if (m === 3) vertices.push(...xyz, ...dir, u, v, m)
        else vertices.push(...xyz, ...dir, (u*7680-x)/(r-x), (v*4320-y)/(b-y), m)
      }
      const idx = glb.accessors[p.indices]
      for (const i of new Uint16Array(file, start(idx.bufferView), idx.count)) batches[layer].push(base+i)
    }
  }
  glb.scenes[0].nodes.forEach(id => visit(id, mat4.identity()))
  function upload(data: Float32Array<ArrayBuffer> | Uint32Array<ArrayBuffer>, usage: GPUBufferUsageFlags) {
    const buffer = device.createBuffer({size: data.byteLength, usage: usage | GPUBufferUsage.COPY_DST})
    device.queue.writeBuffer(buffer, 0, data)
    return buffer
  }
  const vertex = upload(new Float32Array(vertices), GPUBufferUsage.VERTEX)
  const index = upload(new Uint32Array(batches.flat()), GPUBufferUsage.INDEX)
  const mipModule = device.createShaderModule({
    label: 'mipmap',
    code: `
      struct Out { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
      @group(0) @binding(0) var s: sampler;
      @group(0) @binding(1) var t: texture_2d<f32>;
      @vertex fn vs(@builtin(vertex_index) i: u32) -> Out {
        let xy = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
        return Out(vec4f(xy * 2. - 1., 0., 1.), vec2f(xy.x, 1. - xy.y));
      }
      @fragment fn fs(v: Out) -> @location(0) vec4f {
        return textureSampleLevel(t, s, v.uv, 0.);
      }
    `,
  })
  const mipPipeline = await device.createRenderPipelineAsync({
    label: 'mipmap', layout: 'auto',
    vertex: { module: mipModule, entryPoint: 'vs' },
    fragment: { module: mipModule, entryPoint: 'fs', targets: [{ format: 'rgba8unorm' }] },
  })
  const mipSampler = device.createSampler({ minFilter: 'linear', magFilter: 'linear' })
  function generateMipmaps(texture: GPUTexture, mipLevelCount: number) {
    if (mipLevelCount <= 1) return
    const cmd = device.createCommandEncoder()
    for (let level = 1; level < mipLevelCount; level++) {
      const group = device.createBindGroup({
        layout: mipPipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: mipSampler },
          { binding: 1, resource: texture.createView({ baseMipLevel: level - 1, mipLevelCount: 1 }) },
        ],
      })
      const pass = cmd.beginRenderPass({
        colorAttachments: [{
          view: texture.createView({ baseMipLevel: level, mipLevelCount: 1 }),
          loadOp: 'clear', storeOp: 'store',
        }],
      })
      pass.setPipeline(mipPipeline)
      pass.setBindGroup(0, group)
      pass.draw(3)
      pass.end()
    }
    device.queue.submit([cmd.finish()])
  }
  const layers = []
  let first = 0
  for (const [i, batch] of batches.entries()) {
    if (!batch.length) continue
    const {bufferView: view, mimeType, extras} = glb.images[i]
    const image = new Blob([new Uint8Array(file, start(view), glb.bufferViews[view].byteLength)], {type: mimeType})
    // The standalone Pages edition stores the same sheets at GPU upload resolution.
    const s = extras?.scale ?? 1
    const [x,y,r,b] = crops[i]
    const width = (r-x)/2, height = (b-y)/2
    const mipLevelCount = Math.floor(Math.log2(Math.max(width, height))) + 1
    const bitmap = await createImageBitmap(image, x*s,y*s,(r-x)*s,(b-y)*s, {
      resizeWidth: width, resizeHeight: height, resizeQuality: 'high', colorSpaceConversion: 'none',
    })
    const texture = device.createTexture({size: [width, height], mipLevelCount, format: 'rgba8unorm',
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT})
    device.queue.copyExternalImageToTexture({source: bitmap}, {texture, premultipliedAlpha: true}, [width, height])
    bitmap.close()
    generateMipmaps(texture, mipLevelCount)
    layers.push({view: texture.createView(), first, count: batch.length})
    first += batch.length
    onProgress(Math.round((i+1)/batches.length*100))
  }
  return { vertex, index, layers }
}
