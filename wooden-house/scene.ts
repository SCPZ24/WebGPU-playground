import { garden } from './garden'
import { mat4, vec3, type Mat4 } from 'wgpu-matrix'

interface Node {
  name: string
  children?: number[]
  mesh?: number
  translation?: number[]
  rotation?: number[]
  scale?: number[]
}
interface Primitive {
  indices: number
  material?: number
  attributes: Record<string, number>
}
interface Draw {
  p: Primitive
  world: Mat4
  uv?: number
  material: number
}
interface Model {
  materials: {
    pbrMetallicRoughness?: {
      baseColorTexture?: { index: number; texCoord?: number }
      baseColorFactor?: number[]
    }
  }[]
  textures: { source: number }[]
  scenes: { nodes: number[] }[]
  nodes: Node[]
  meshes: { primitives: Primitive[] }[]
  accessors: { bufferView: number; componentType: number; byteOffset?: number; count: number }[]
  bufferViews: { byteOffset: number; byteLength: number }[]
  images: { bufferView: number; mimeType: string }[]
}

// This Blender export contains very large strand meshes, rig helpers, and offline
// volume boxes. Read just the static illustration layers, retaining the real UVs.
export async function loadScene(device: GPUDevice) {
  const url = './blender-5.3-splash.glb'
  let complete: ArrayBuffer | undefined
  async function range(lo: number, hi: number) {
    if (complete) return complete.slice(lo, hi)
    const response = await fetch(url, { headers: { Range: `bytes=${lo}-${hi - 1}` } })
    if (!response.ok) throw Error(`${url}: HTTP ${response.status}`)
    const data = await response.arrayBuffer()
    if (response.status === 206) return data
    complete = data
    return data.slice(lo, hi)
  }
  const header = new DataView(await range(0, 20))
  if (header.getUint32(0, true) !== 0x46546c67) throw Error(`未找到有效的 ${url}`)
  const end = 20 + header.getUint32(12, true)
  const glb: Model = JSON.parse(new TextDecoder().decode(await range(20, end)))
  const bin = end + 8
  for (const view of glb.bufferViews) view.byteOffset ??= 0
  // [original-only | shared | NPR-only | garden] gives both modes a single
  // contiguous draw without duplicating the main character and bridge meshes.
  const original: Draw[] = [],
    shared: Draw[] = [],
    styled: Draw[] = []
  const layers = [1, 4, 6, 9] // brick brushwork, raccoon, hedgehog, knitted cap
  const views = new Set(layers.map((i) => glb.images[i].bufferView))
  const extraImages: number[] = []
  const materials = new Float32Array((glb.materials.length + 2) * 4)
  const white = glb.materials.length,
    black = white + 1
  materials.set([1, 1, 1, -1, 0, 0, 0, -1], white * 4)
  function baseUV(p: Primitive) {
    if (p.material === undefined) return p.attributes.TEXCOORD_0
    const pbr = glb.materials[p.material].pbrMetallicRoughness
    const texture = pbr?.baseColorTexture
    const [r, g, b] = pbr?.baseColorFactor ?? [1, 1, 1]
    let layer = -1
    if (texture) {
      const source = glb.textures[texture.index].source
      layer = layers.indexOf(source)
      if (layer < 0) {
        if (!extraImages.includes(source)) extraImages.push(source)
        layer = layers.length + extraImages.indexOf(source)
      }
    }
    materials.set([r, g, b, layer], p.material * 4)
    return p.attributes[`TEXCOORD_${texture?.texCoord ?? 0}`]
  }
  function visit(i: number, parent: Mat4) {
    const node = glb.nodes[i]
    const m = mat4.fromQuat(node.rotation ?? [0, 0, 0, 1])
    mat4.setTranslation(m, node.translation ?? [0, 0, 0], m)
    const world = mat4.multiply(parent, mat4.scale(m, node.scale ?? [1, 1, 1]))
    node.children?.forEach((c) => visit(c, world))
    if (node.mesh === undefined || (i > 61 && i < 412) || i > 480 || i === 453) return
    const proxy = [26, 36, 42, 45, 46, 47, 48].includes(i)
    const facade = i >= 49 && i <= 61
    for (const p of glb.meshes[node.mesh].primitives) {
      if ([34, 49, 50, 55].includes(p.material ?? -1)) continue
      const uv = p.attributes.TEXCOORD_0,
        originalUV = baseUV(p)
      const highlight = node.name.includes('highlight')
      const draw = { p, world, uv, material: p.material ?? (highlight ? 48 : 30) }
      if (proxy || facade || originalUV !== uv || p.material === undefined) {
        // The unassigned curve meshes in this file carry black COLOR_0.
        original.push({ p, world, uv: originalUV, material: p.material ?? (highlight ? white : black) })
        if (!proxy) {
          if (facade) {
            draw.world = mat4.copy(world)
            draw.world[12] += 7.2
          }
          styled.push(draw)
        }
      } else shared.push(draw)
      for (const a of [p.indices, p.attributes.POSITION, p.attributes.NORMAL, uv, originalUV]) {
        if (a !== undefined) views.add(glb.accessors[a].bufferView)
      }
    }
  }
  glb.scenes[0].nodes.forEach((i) => visit(i, mat4.identity()))

  // Coalesce nearby views to avoid hundreds of tiny HTTP requests.
  const chunks: { lo: number; hi: number; ids: number[] }[] = []
  for (const id of [...views].sort(
    (a, b) => glb.bufferViews[a].byteOffset - glb.bufferViews[b].byteOffset,
  )) {
    const { byteOffset: lo, byteLength } = glb.bufferViews[id]
    const last = chunks.at(-1)
    if (last && lo - last.hi < 128 * 1024) {
      last.hi = lo + byteLength
      last.ids.push(id)
    } else chunks.push({ lo, hi: lo + byteLength, ids: [id] })
  }
  const bytes = new Map<number, Uint8Array<ArrayBuffer>>()
  await Promise.all(
    chunks.map(async ({ lo, hi, ids }) => {
      const chunk = await range(bin + lo, bin + hi)
      for (const id of ids) {
        const v = glb.bufferViews[id]
        bytes.set(id, new Uint8Array(chunk, v.byteOffset - lo, v.byteLength))
      }
    }),
  )
  function attrib(id: number) {
    const a = glb.accessors[id],
      v = bytes.get(a.bufferView)!
    const Type =
      a.componentType === 5126 ? Float32Array : a.componentType === 5123 ? Uint16Array : Uint32Array
    return new Type(v.buffer, v.byteOffset + (a.byteOffset ?? 0), v.byteLength / Type.BYTES_PER_ELEMENT)
  }
  async function makeAtlas(images: number[], width: number, source: (id: number) => Promise<BlobPart>) {
    const mipLevelCount = Math.log2(width) + 1
    const atlas = device.createTexture({
      size: [width, width, images.length],
      format: 'rgba8unorm',
      mipLevelCount,
      usage: GPUTextureUsage.COPY_DST | GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.RENDER_ATTACHMENT,
    })
    await Promise.all(
      images.map(async (index, z) => {
        const image = glb.images[index]
        const bitmap = await createImageBitmap(
          new Blob([await source(image.bufferView)], { type: image.mimeType }),
          { resizeWidth: width, resizeHeight: width, resizeQuality: 'high' },
        )
        for (let mipLevel = 0; mipLevel < mipLevelCount; mipLevel++) {
          const size = width >> mipLevel
          const canvas = new OffscreenCanvas(size, size)
          canvas.getContext('2d')!.drawImage(bitmap, 0, 0, size, size)
          device.queue.copyExternalImageToTexture(
            { source: canvas },
            { texture: atlas, mipLevel, origin: [0, 0, z] },
            [size, size],
          )
        }
        bitmap.close()
      }),
    )
    return atlas
  }
  const textures = makeAtlas(layers, 2048, async (id) => bytes.get(id)!)
  // Fetch the original streaks and satchel textures only on the first B press.
  async function loadOriginalTextures() {
    const extra = await makeAtlas(extraImages, 1024, async (id) => {
      const local = bytes.get(id)
      if (local) return local
      const { byteOffset, byteLength } = glb.bufferViews[id]
      return range(bin + byteOffset, bin + byteOffset + byteLength)
    })
    bytes.clear()
    return extra
  }

  const vertices: number[] = [],
    indices: number[] = []
  const point = vec3.create(),
    normal = vec3.create()
  function append({ p, world, uv: uvID, material }: Draw) {
    const normals = mat4.transpose(mat4.inverse(world))
    const pos = attrib(p.attributes.POSITION),
      nor = attrib(p.attributes.NORMAL)
    const uv = uvID !== undefined ? attrib(uvID) : null
    const base = vertices.length / 9
    for (let i = 0; i < pos.length / 3; i++) {
      vec3.transformMat4(pos.subarray(i * 3, i * 3 + 3), world, point)
      vec3.transformMat4Upper3x3(nor.subarray(i * 3, i * 3 + 3), normals, normal)
      vertices.push(
        ...point,
        ...vec3.normalize(normal, normal),
        uv?.[i * 2] ?? 0,
        uv?.[i * 2 + 1] ?? 0,
        material,
      )
    }
    for (const idx of attrib(p.indices)) indices.push(base + idx)
  }
  original.forEach(append)
  const nprStart = indices.length
  shared.forEach(append)
  const originalCount = indices.length
  styled.forEach(append)
  const shadowCount = garden(vertices, indices) - nprStart
  const scene = {
    vertices: new Float32Array(vertices),
    indices: new Uint32Array(indices),
    nprStart,
    originalCount,
    shadowCount,
    atlas: await textures,
    materials,
    loadOriginalTextures,
  }
  // The lazy texture loader survives across frames. Release the construction
  // arrays and, on servers without Range, retain only the two deferred images.
  vertices.length = indices.length = 0
  bytes.clear()
  if (complete) {
    for (const index of extraImages) {
      const id = glb.images[index].bufferView
      const { byteOffset, byteLength } = glb.bufferViews[id]
      bytes.set(id, new Uint8Array(await range(bin + byteOffset, bin + byteOffset + byteLength)))
    }
    complete = undefined
  }
  return scene
}
