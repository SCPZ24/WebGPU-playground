// Optional local export: node export-pages.mjs [source-directory route-name]
// Pages serves the resulting HTML directly. The default lake export needs the
// local GLB and cwebp (libwebp). Add ordinary standalone works by hand: create
// <slug>/index.html and link ./<slug>/ from the gallery; no export required.
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve, basename } from 'node:path'
import { build } from 'vite'

// Keep the original 8K model local. The renderer halves each sheet before
// uploading it anyway, so do that once here and encode the result with cwebp.
function packLake(file) {
  const end = 20 + file.readUInt32LE(12)
  const model = JSON.parse(file.toString('utf8', 20, end))
  const images = new Map(model.images.map(image => [image.bufferView, image]))
  const chunks = []
  let size = 0
  for (const [i, view] of model.bufferViews.entries()) {
    const start = end + 8 + (view.byteOffset ?? 0)
    let bytes = file.subarray(start, start + view.byteLength)
    const image = images.get(i)
    if (image) {
      // The original background is replaced by sky.wgsl, not sampled.
      const width = image.name === 'layer_background_base' ? 1 : bytes.readUInt32BE(16) / 2
      bytes = execFileSync('cwebp', ['-quiet', '-q', '96', '-resize', String(width), '0', '-o', '-', '--', '-'],
        { input: bytes, maxBuffer: 16 * 1024 * 1024 })
      image.mimeType = 'image/webp'
      image.extras = { scale: 0.5 }
    }
    view.byteOffset = size
    view.byteLength = bytes.length
    const padding = Buffer.alloc((4 - bytes.length % 4) % 4)
    chunks.push(bytes, padding)
    size += bytes.length + padding.length
  }
  model.buffers[0].byteLength = size
  const json = Buffer.from(JSON.stringify(model))
  const aligned = (json.length + 3) & ~3
  const header = Buffer.alloc(28 + aligned, 0x20)
  file.copy(header, 0, 0, 20)
  header.writeUInt32LE(header.length + size, 8)
  header.writeUInt32LE(aligned, 12)
  json.copy(header, 20)
  header.writeUInt32LE(size, 20 + aligned)
  header.write('BIN\0', 24 + aligned)
  return Buffer.concat([header, ...chunks]).toString('base64')
}

async function exportPage(source, route) {
  const root = resolve(import.meta.dirname, source)
  const dest = join(import.meta.dirname, route)
  if (root === dest) throw Error('Choose a different output directory to protect the source HTML')
  const template = await readFile(join(root, 'index.html'), 'utf8')
  const [output] = await build({
    root, configFile: false, publicDir: false,
    plugins: [{
      name: 'inline-lake', enforce: 'pre',
      async load(id) {
        if (!id.endsWith('/blender-4.3-splash.glb?url')) return
        const data = packLake(await readFile(id.split('?')[0]))
        return `export default "data:application/octet-stream;base64,${data}"`
      },
    }],
    build: { write: false, lib: { entry: join(root, 'main.ts'), name: 'Playground', formats: ['iife'] } },
  })
  const [bundle] = output.output
  const entry = '<script type="module" src="./main.ts"></script>'
  if (!template.includes(entry) || output.output.length !== 1 || bundle.type !== 'chunk') {
    throw Error(`Cannot export ${route} as a standalone HTML file`)
  }
  const code = bundle.code.replace(/<\/script/gi, '<\\/script')
  const html = template.replace(entry, () => `<!-- Generated from ${basename(root)}/ by export-pages.mjs -->\n<script>${code}</script>`)
  await mkdir(dest, {recursive: true})
  await writeFile(join(dest, 'index.html'), html)
  console.log(`${route}/index.html: ${(Buffer.byteLength(html) / 1048576).toFixed(2)} MiB`)
}

const [source = 'a63lab', route = 'windy-lake'] = process.argv.slice(2)
if (process.argv.length === 3 || !/^[a-z0-9-]+$/.test(route)) {
  throw Error('Usage: node export-pages.mjs [source-directory route-name]')
}
await exportPage(source, route)
