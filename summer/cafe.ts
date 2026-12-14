// Caffè Bernini by Jellepostma, CC BY 4.0. See author.md.
import { loadPackedScene } from '../packed-scene'

interface Primitive {
  attributes: Record<'POSITION' | 'NORMAL' | 'TEXCOORD_0', number>
  indices: number
  material: number
}
interface Document {
  bufferViews: { byteOffset?: number; byteLength: number }[]
  accessors: { bufferView: number; byteOffset?: number; count: number }[]
  meshes: { primitives: Primitive[] }[]
  images: { bufferView: number }[]
  materials: { emissiveTexture?: { index: number } }[]
}

// All meshes share the same root transform. Keep the author's Z-up coordinates
// and use the GLB's tightly packed attribute streams directly in WebGPU.
export async function loadCafe(device: GPUDevice) {
  const {doc: document, bytes, bin} = await loadPackedScene()
  const doc: Document = document
  const offset = (index: number) => {
    const a = doc.accessors[index]
    return (doc.bufferViews[a.bufferView].byteOffset ?? 0) + (a.byteOffset ?? 0)
  }
  const size = doc.bufferViews[doc.images[0].bufferView].byteOffset!
  const buffer = device.createBuffer({
    size,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.INDEX,
    mappedAtCreation: true,
  })
  const mapped = buffer.getMappedRange()
  new Uint8Array(mapped).set(new Uint8Array(bytes, bin, size))
  // The original is a cut-away diorama. Extend the four cables past the
  // frame, turn the mirrored CAFFE letters and clear the near roadworks.
  const meshes = doc.meshes.flatMap((m) => m.primitives)
  for (const p of meshes.slice(0, 2)) {
    const pos = p.attributes.POSITION
    const v = new Float32Array(mapped, offset(pos), doc.accessors[pos].count * 3)
    for (let i = 0; i < v.length; i += 3) {
      const x = v[i],
        y = v[i + 1],
        z = v[i + 2]
      if (pos === 0 && i >= 6013 * 3 && i < 6469 * 3) {
        const along = y - (i < 6241 * 3 ? 3.55 : 0)
        if (along > 55) {
          v[i] -= 180
          v[i + 1] += 233
          v[i + 2] -= 1
        }
        if (along < 14) {
          v[i] += 51
          v[i + 1] -= 47.94
        }
      }
      if (y > 37.25 && x > 6.4 && x < 8.9 && z > 20 && z < 38) {
        const d = (x - 7.643) * 0.792 + (y - 38.295) * 0.611
        v[i] -= 1.584 * d
        v[i + 1] -= 1.222 * d
      }
    }
    const ix = new Uint32Array(mapped, offset(p.indices), doc.accessors[p.indices].count)
    for (let i = 0; i < ix.length; i += 3) {
      const a = ix[i] * 3,
        b = ix[i + 1] * 3,
        c = ix[i + 2] * 3
      const x = v[a],
        y = v[a + 1],
        z = v[a + 2]
      const road = z < 14 && (x > 59.5 || (x > 29 && y > 22) || (x > 39 && y < 17))
      const topiary = x < 19.1 && y < -33.8 && z < 21
      const mx = (x + v[b] + v[c]) / 3,
        my = (y + v[b + 1] + v[c + 1]) / 3,
        mz = (z + v[b + 2] + v[c + 2]) / 3
      const dx = mx - 57.435,
        dy = my - 19.44
      const r = Math.hypot(dx, dy)
      const ang = Math.atan2(dy, dx)
      const poleText = mz > 18.5 && mz < 27.6 && ang > -1.25 && ang < -0.45 && r > 1.735 && r < 1.88
      if (road || topiary || poleText) ix.fill(0, i, i + 3)
    }
  }
  buffer.unmap()

  const maps = device.createTexture({
    size: [1024, 1024, 3],
    format: 'rgba8unorm',
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
  })
  await Promise.all(
    doc.images.map(async (image, z) => {
      const v = doc.bufferViews[image.bufferView]
      const png = new Uint8Array(bytes, bin + v.byteOffset!, v.byteLength)
      const source = await createImageBitmap(new Blob([png]), { colorSpaceConversion: 'none' })
      device.queue.copyExternalImageToTexture({ source }, { texture: maps, origin: [0, 0, z] }, [1024, 1024])
      source.close()
    }),
  )
  function draw(pass: GPURenderPassEncoder, glass: boolean, backlight = false) {
    for (const p of meshes) {
      if ((p.material === 1) !== glass) continue
      pass.setVertexBuffer(0, buffer, offset(p.attributes.POSITION))
      pass.setVertexBuffer(1, buffer, offset(p.attributes.NORMAL))
      pass.setVertexBuffer(2, buffer, offset(p.attributes.TEXCOORD_0))
      pass.setIndexBuffer(buffer, 'uint32', offset(p.indices))
      const layer = doc.materials[p.material].emissiveTexture?.index ?? 0
      pass.drawIndexed(doc.accessors[p.indices].count, 1, 0, 0, p.material + layer * 8)
    }
    // Five enamel backing plates inside the hollow vertical sign.
    if (backlight) pass.draw(6, 5, 0, 32)
  }
  return { maps, draw }
}
