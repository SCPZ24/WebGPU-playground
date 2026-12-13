// Run from any directory: node publish-scenes.mjs [--pack]
// --pack needs local source GLBs and cwebp. Otherwise rebuilds JS from existing packages.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { gzipSync } from 'node:zlib'
import { build } from 'vite'
const root = import.meta.dirname
const scenes = {
  'wooden-house': 'blender-5.3-splash.glb',
  'sea-light': 'gold-splash_screen.glb',
  'tree-house': 'fire_in_the_sky.glb',
  summer: 'caffe_bernini.glb',
}
async function pack(route, filename) {
  const source = await readFile(join(root, route, filename))
  const end = 20 + source.readUInt32LE(12), bin = end + 8
  const doc = JSON.parse(source.toString('utf8', 20, end))
  const selected = new Set()
  const accessor = id => { if (id !== undefined) selected.add(doc.accessors[id].bufferView) }
  const primitive = (p, attrs) => { accessor(p.indices); for (const key of attrs) accessor(p.attributes[key]) }
  let images = []
  if (route === 'wooden-house') {
    for (const [i, node] of doc.nodes.entries()) {
      if (node.mesh === undefined || (i > 61 && i < 412) || i > 480 || i === 453) continue
      for (const p of doc.meshes[node.mesh].primitives) {
        if ([34,49,50,55].includes(p.material)) continue
        primitive(p, ['POSITION','NORMAL','TEXCOORD_0','TEXCOORD_1'])
      }
    }
    images = [0,1,4,5,6,9]
  } else if (route === 'sea-light') {
    for (const m of doc.meshes) {
      if (m.name.startsWith('GEO-underwater-rock') || m.name === 'Cube' || m.name.startsWith('GEO-ballan_wrasse-'))
        primitive(m.primitives[0], ['POSITION','NORMAL','TEXCOORD_0','COLOR_1'])
    }
    images = doc.images.map((_,i)=>i)
  } else if (route === 'tree-house') {
    for (const m of doc.meshes) for (const p of m.primitives)
      primitive(p, p.material===0 ? ['POSITION','NORMAL','COLOR_0'] : ['POSITION','NORMAL'])
  } else {
    for (const m of doc.meshes) for (const p of m.primitives)
      primitive(p,['POSITION','NORMAL','TEXCOORD_0'])
    images = doc.images.map((_,i)=>i)
  }
  for (const i of images) selected.add(doc.images[i].bufferView)
  const imageViews = new Map(images.map(i=>[doc.images[i].bufferView,doc.images[i]]))
  let offset = 0
  const chunks = []
  for (const [id, view] of doc.bufferViews.entries()) {
    if (!selected.has(id)) {view.byteOffset=0; view.byteLength=0; continue}
    let data = source.subarray(bin+(view.byteOffset??0),bin+(view.byteOffset??0)+view.byteLength)
    const image = imageViews.get(id)
    if (image) {
      // Lossless WebP keeps painted masks and alpha intact; no resampling.
      data = execFileSync('cwebp',['-quiet','-lossless','-m','6','-o','-','--','-'],{input:data,maxBuffer:128*1024*1024})
      image.mimeType='image/webp'
    }
    view.byteOffset=offset; view.byteLength=data.length
    const pad=Buffer.alloc((4-data.length%4)%4)
    chunks.push(data,pad); offset+=data.length+pad.length
  }
  doc.buffers=[{byteLength:offset}]
  const json=Buffer.from(JSON.stringify(doc)), length=(json.length+3)&~3
  const header=Buffer.alloc(4+length,32);header.writeUInt32LE(length);json.copy(header,4)
  const packed=gzipSync(Buffer.concat([header,...chunks]),{level:9})
  await writeFile(join(root,route,'assets/scene.pack.gz'),packed)
  console.log(`${route}: ${(source.length/1048576).toFixed(1)} MiB → ${(packed.length/1048576).toFixed(2)} MiB`)
}
for (const [route, model] of Object.entries(scenes)) {
  const dir=join(root,route)
  await mkdir(join(dir,'assets'),{recursive:true})
  if (process.argv.includes('--pack')) await pack(route,model)
  const source=join(dir,'source.html')
  const output=await build({root:dir,configFile:false,publicDir:false,base:'./',logLevel:'warn',
    build:{write:false,assetsInlineLimit:0,rollupOptions:{input:source,output:{entryFileNames:'assets/app.js',chunkFileNames:'assets/[name]-[hash].js',assetFileNames:'assets/[name]-[hash][extname]'}}}})
  for (const item of output.output) {
    let name=item.fileName
    if(name==='source.html') name='index.html'
    await mkdir(dirname(join(dir,name)),{recursive:true})
    await writeFile(join(dir,name),item.type==='chunk'?item.code:item.source)
  }
  console.log(`${route}: static page built`)
}
