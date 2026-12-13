// Narrow reader for the tightly packed Blender export in this directory.
type View = { byteOffset?: number; byteLength: number }
type Accessor = { bufferView: number; componentType: number; count: number; min: number[]; max: number[] }
type Primitive = { attributes: Record<string, number>; indices: number }
type Scene = {
  bufferViews: View[]
  accessors: Accessor[]
  images: { bufferView: number }[]
  meshes: { name: string; primitives: Primitive[] }[]
}
export type Batch = {
  vertices: GPUBuffer
  indices: GPUBuffer
  count: number
  instances: GPUBuffer
  copies: number
}
export function randomSequence(seed: number) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
export function batch(device: GPUDevice, data: Float32Array, faces: Uint32Array, instances: number[][]): Batch {
  function upload(array: Float32Array | Uint32Array, usage: GPUBufferUsageFlags) {
    const buffer = device.createBuffer({ size: array.byteLength, usage, mappedAtCreation: true })
    new Uint8Array(buffer.getMappedRange()).set(
      new Uint8Array(array.buffer, array.byteOffset, array.byteLength),
    )
    buffer.unmap()
    return buffer
  }
  return {
    vertices: upload(data, GPUBufferUsage.VERTEX),
    indices: upload(faces, GPUBufferUsage.INDEX),
    count: faces.length,
    instances: upload(new Float32Array(instances.flat()), GPUBufferUsage.VERTEX),
    copies: instances.length,
  }
}

// Vertex clustering for the distant cliffs. Keep the original smooth normals and AO,
// discard collapsed triangles, and reuse the resulting LOD for every depth layer.
function cluster(v: Float32Array, indices: Uint32Array, cells: Int32Array) {
  cells.fill(-1)
  const remap = new Uint32Array(v.length / 10)
  let end = 0
  for (let i = 0; i < v.length; i += 10) {
    const key =
      Math.floor((v[i] + 0.5) * 92) +
      96 * (Math.floor((v[i + 1] + 0.5) * 140) + 144 * Math.floor((v[i + 2] + 0.5) * 92))
    let j = cells[key]
    if (j < 0) {
      j = cells[key] = end
      end += 10
      v.copyWithin(j, i, i + 10)
      v[j + 6] = 1
    } else {
      const w = 1 / ++v[j + 6]
      for (let c = 0; c < 6; c++) v[j + c] += (v[i + c] - v[j + c]) * w
      v[j + 8] += (v[i + 8] - v[j + 8]) * w
    }
    remap[i / 10] = j / 10
  }
  const faces = new Uint32Array(indices.length)
  let n = 0
  for (let i = 0; i < indices.length; i += 3) {
    const a = remap[indices[i]],
      b = remap[indices[i + 1]],
      c = remap[indices[i + 2]]
    if (a !== b && a !== c && b !== c) {
      faces[n++] = a
      faces[n++] = b
      faces[n++] = c
    }
  }
  return { v: v.subarray(0, end), faces: faces.subarray(0, n) }
}

export async function loadScene(device: GPUDevice) {
  const response = await fetch(new URL('./gold-splash_screen.glb', import.meta.url))
  if (!response.ok) throw Error(`GLB: ${response.status}`)
  const file = await response.arrayBuffer(),
    header = new Uint32Array(file, 0, 5)
  if (header[0] !== 0x46546c67) throw Error('未找到 gold-splash_screen.glb')
  const glb: Scene = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 20, header[3])))
  function bytes(index: number) {
    const b = glb.bufferViews[index]
    return new Uint8Array(file, 28 + header[3] + (b.byteOffset ?? 0), b.byteLength)
  }
  function values(i: number) {
    const a = glb.accessors[i],
      b = bytes(a.bufferView)
    const Type = a.componentType === 5126 ? Float32Array : a.componentType === 5125 ? Uint32Array : Uint16Array
    return new Type(file, b.byteOffset, b.byteLength / Type.BYTES_PER_ELEMENT)
  }
  const images = await Promise.all(
    glb.images.map(async (img) => {
      const bitmap = await createImageBitmap(new Blob([bytes(img.bufferView)], { type: 'image/png' }), {
        colorSpaceConversion: 'none',
      })
      const tex = device.createTexture({
        size: [bitmap.width, bitmap.height],
        format: 'rgba8unorm',
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
      })
      device.queue.copyExternalImageToTexture({ source: bitmap }, { texture: tex }, [
        bitmap.width,
        bitmap.height,
      ])
      bitmap.close()
      return tex
    }),
  )
  const opaque: Batch[] = [],
    fins: Batch[] = []
  const cells = new Int32Array(96 * 144 * 96)
  // x,y as fractions of the frame, depth, in-plane angle, width/height/depth, variant
  const cliffs = [
    [
      [-0.44, -0.22, 3.7, -0.1, 0.39, 1.03, 0.43, 0],
      [0.38, -0.43, 5.7, 0.18, -0.4, 0.88, 0.32, 0],
    ],
    [
      [0.52, -0.38, 2.5, 0.02, -0.5, 1.02, 0.42, 0],
      [-0.26, -0.49, 7.3, -0.25, 0.38, 0.8, 0.28, 0],
    ],
    [
      [-0.42, -0.55, 1.6, -0.2, 0.61, 0.61, 0.46, 0],
      [0.36, -0.63, 1.38, 0.04, -0.57, 0.6, 0.41, 0],
      [0.02, -0.66, 6, 0, 0.87, 0.81, 0.47, 0],
    ],
  ]
  const rand = randomSequence(15),
    schools: number[][] = []
  for (const [cx, cy, depth, size, slope, count] of [
    [0.29, 0.01, 3, 0.053, 0.22, 23],
    [-0.24, 0.18, 4.1, 0.037, -0.19, 17],
    [0.03, -0.28, 4.7, 0.035, 0.3, 32],
  ]) {
    for (let k = 0; k < count; k++) {
      const dx = (rand() - 0.5) * 0.39,
        scale = size * (0.5 + rand())
      schools.push([
        cx + dx,
        cy + dx * slope + (rand() + rand() - 1) * 0.115,
        depth + rand() * 0.6,
        slope * 0.5 + (rand() - 0.5) * 0.44,
        scale,
        scale,
        scale,
        rand() * 60,
      ])
    }
  }
  // The wrasse export is already in world space in the bind pose. Subtract
  // its pivot, then swap x/z to bring the painted flank toward the lens.
  // Mesh indices double as material IDs in ocean.wgsl (1 body, 3 eyes,
  // other 0..6 fins, 11..13 cliffs and 20 the low-poly schooling fish).
  const pivot = [4, -14.17, 0]
  for (const [id, mesh] of glb.meshes.entries()) {
    const rock = mesh.name.startsWith('GEO-underwater-rock'),
      small = mesh.name === 'Cube'
    if (!rock && !small && !mesh.name.startsWith('GEO-ballan_wrasse-')) continue
    const prim = mesh.primitives[0],
      a = prim.attributes,
      meta = glb.accessors[a.POSITION]
    const p = values(a.POSITION),
      n = values(a.NORMAL),
      uv = values(a.TEXCOORD_0),
      mask = a.COLOR_1 === undefined ? null : values(a.COLOR_1)
    const v = new Float32Array(meta.count * 10)
    for (let i = 0; i < meta.count; i++) {
      for (let k = 0; k < 3; k++) {
        const axis = 2 - k,
          value = p[i * 3 + axis]
        v[i * 10 + k] = rock
          ? (value - meta.min[axis]) / (meta.max[axis] - meta.min[axis]) - 0.5
          : small
            ? value
            : value - pivot[axis]
        v[i * 10 + 3 + k] = n[i * 3 + axis]
      }
      v[i * 10 + 6] = uv[i * 2]
      v[i * 10 + 7] = uv[i * 2 + 1]
      v[i * 10 + 8] = mask ? mask[i * 4] / 65535 : 1
      v[i * 10 + 9] = id
    }
    const indices = values(prim.indices)
    const faces = indices instanceof Uint32Array ? indices : new Uint32Array(indices)
    if (rock) {
      const lod = cluster(v, faces, cells)
      opaque.push(batch(device, lod.v, lod.faces, cliffs[id - 11]))
    } else if (small) opaque.push(batch(device, v, faces, schools))
    else
      (id === 1 || id === 3 ? opaque : fins).push(
        batch(device, v, faces, [[-0.075, -0.055, 1, 0.23, 1.07, 1.07, 1.07, 0]]),
      )
  }
  return { opaque, fins, images }
}
