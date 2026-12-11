// ============================================================================
// Mipmap 线性降采样 Blit 着色器（全屏三角形，无需 VertexBuffer）
// 供 src/core/texture.ts 中的 generateMipmaps() 调用：
// 每次 draw(3) 将第 i-1 级纹理通过线性过滤（linear）采样渲染到第 i 级纹理视图。
// ============================================================================

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  // 覆盖整个 NDC [-1, 1] x [-1, 1] 的超大三角形（3 个顶点，免去顶点缓冲绑定）
  var positions = array<vec2f, 3>(
    vec2f(-1.0, -1.0),
    vec2f( 3.0, -1.0),
    vec2f(-1.0,  3.0),
  );

  let pos = positions[vertexIndex];

  var output: VertexOutput;
  output.position = vec4f(pos, 0.0, 1.0);
  // 将 NDC 坐标映射为 WebGPU 纹理 UV（左上角 (0, 0)，右下角 (1, 1)）
  output.uv = vec2f(pos.x * 0.5 + 0.5, 0.5 - pos.y * 0.5);
  return output;
}

@group(0) @binding(0) var mipSampler: sampler;
@group(0) @binding(1) var mipTexture: texture_2d<f32>;

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
  return textureSample(mipTexture, mipSampler, input.uv);
}
