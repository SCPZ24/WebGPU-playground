import { garden } from './garden'

// Layout specific to WON's Feather export: all meshes share the same rotation.
interface Scene {
  bufferViews: { byteOffset?: number }[]
  accessors: { bufferView: number; byteOffset?: number; count: number }[]
  meshes: { primitives: { attributes: Record<string, number>; indices: number; material: number }[] }[]
  materials: { emissiveFactor: number[] }[]
}

export const vertexLayout: GPUVertexBufferLayout = {
  arrayStride: 20, attributes: [
    {format:'float32x3', offset:0, shaderLocation:0},
    {format:'snorm8x4', offset:12, shaderLocation:1},
    {format:'unorm8x4', offset:16, shaderLocation:2},
  ],
}

export async function loadHouse(device: GPUDevice) {
  const response = await fetch(new URL('./fire_in_the_sky.glb', import.meta.url))
  if (!response.ok) throw Error(`GLB: ${response.status}`)
  const bytes = await response.arrayBuffer()
  const header = new Uint32Array(bytes,0,5)
  if (header[0] !== 0x46546c67) throw Error('未找到 fire_in_the_sky.glb')
  const scene: Scene = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,header[3])))
  const parts = scene.meshes.flatMap(m => m.primitives)
  const count = (i: number) => scene.accessors[i].count
  function offset(i: number) {
    const a = scene.accessors[i]
    return 28 + header[3] + (scene.bufferViews[a.bufferView].byteOffset ?? 0) + (a.byteOffset ?? 0)
  }
  const vertices = parts.reduce((n,p) => n + count(p.attributes.POSITION),0)
  const indices = parts.reduce((n,p) => n + count(p.indices),0)
  const vb = device.createBuffer({size:vertices*20,usage:GPUBufferUsage.VERTEX,mappedAtCreation:true})
  const ib = device.createBuffer({size:indices*4,usage:GPUBufferUsage.INDEX,mappedAtCreation:true})
  const pos = new Float32Array(vb.getMappedRange())
  const data = new Uint8Array(pos.buffer)
  const idx = new Uint32Array(ib.getMappedRange())
  let base = 0, cursor = 0
  const buds: number[] = []
  const canopy = new Set([81,89,90,91,92,109,110,112,113,116,118,120])
  // The unlit painting bakes violet shadows into its colors. Group strokes
  // by surface for daylight, leaving the original color and material intact.
  const plaster = new Set([1,3,4,7,9,31,34,128,160,161])
  const slate = new Set([11,21,24,25,26,27,28,29,30,32,33])
  const tile = new Set([35,36,37,38,66,162,163,164,165])
  const leavesAndShrubs = new Set([...canopy,12,13,19,70,84,93,101])
  const walls = new Set([8,10])
  const trim = new Set([125,126,127])
  const surfaces = [plaster,slate,tile,leavesAndShrubs,walls,trim]
  for (const [part, {attributes:a, material:id, indices:i}] of parts.entries()) {
    const surface = 1 + surfaces.findIndex(group => group.has(part))
    const length = count(a.POSITION)
    const p = new Float32Array(bytes,offset(a.POSITION),length*3)
    const n = new Float32Array(bytes,offset(a.NORMAL),length*3)
    const c = id === 0 ? new Float32Array(bytes,offset(a.COLOR_0),length*4) : null
    const light = scene.materials[id].emissiveFactor
    for (let j=0; j<length; j++) {
      const k = (base+j)*5, t = j*3
      pos[k] = p[t]; pos[k+1] = -p[t+2]; pos[k+2] = p[t+1]
      data[k*4+12] = Math.round(n[t]*127)
      data[k*4+13] = Math.round(-n[t+2]*127)
      data[k*4+14] = Math.round(n[t+1]*127)
      data[k*4+15] = surface // unused fourth byte of the packed normal
      for (let h=0; h<3; h++) data[k*4+16+h] = Math.round((c ? c[j*4+h] : light[h])*255)
      data[k*4+19] = id
    }
    if (canopy.has(part)) {
      for (let j=0; j<length; j+=131) buds.push((base+j)*5)
    }
    const ids = new Uint32Array(bytes,offset(i),count(i))
    for (const value of ids) idx[cursor++] = value+base
    base += length
  }
  const leaves = garden(device,pos,buds)
  vb.unmap(); ib.unmap()
  return (pass: GPURenderPassEncoder, original=false) => {
    pass.setVertexBuffer(0,vb); pass.setIndexBuffer(ib,'uint32'); pass.drawIndexed(indices)
    if (!original) leaves(pass)
  }
}
