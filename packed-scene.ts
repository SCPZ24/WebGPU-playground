// Published asset: gzip([uint32 JSON byte length][padded JSON][packed views]).
// This is a scene-specific data package, not a GLB and needs no glTF runtime.
export async function loadPackedScene() {
  const url = new URL('./assets/scene.pack.gz', document.baseURI)
  const response = await fetch(url)
  if (!response.ok) throw Error(`Scene asset: HTTP ${response.status} (${url.pathname})`)
  if (!response.body) throw Error('Scene response has no body')
  // Vite/sirv (and any server that maps *.gz to Content-Encoding: gzip) makes the
  // browser decode the body already, so sniff the gzip magic bytes instead of the
  // file name; GitHub Pages serves the raw gzip stream and still needs inflating.
  const raw = await response.arrayBuffer()
  const head = new Uint8Array(raw, 0, 2)
  const bytes = head[0] === 0x1f && head[1] === 0x8b
    ? await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    : raw
  const length = new DataView(bytes).getUint32(0, true)
  const doc = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, length)))
  return { doc, bytes, bin: 4 + length }
}
