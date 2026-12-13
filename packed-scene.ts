// Published asset: gzip([uint32 JSON byte length][padded JSON][packed views]).
// This is a scene-specific data package, not a GLB and needs no glTF runtime.
export async function loadPackedScene() {
  const url = new URL('./assets/scene.pack.gz', document.baseURI)
  const response = await fetch(url)
  if (!response.ok) throw Error(`Scene asset: HTTP ${response.status} (${url.pathname})`)
  if (!response.body) throw Error('Scene response has no body')
  const bytes = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const length = new DataView(bytes).getUint32(0, true)
  const doc = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, length)))
  return { doc, bytes, bin: 4 + length }
}
