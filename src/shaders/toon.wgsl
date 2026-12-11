// ============================================================================
// 阶段一实战练习：3D 基础三渲二（Cel-Shading）着色器
// 严格遵守 WGSL Uniform 16 字节对齐规范，总大小 192 Bytes
// ============================================================================

struct ToonUniforms {
  mvpMatrix: mat4x4f,    // [0..64)    64B: Projection * View * Model 复合矩阵
  modelMatrix: mat4x4f,  // [64..128)  64B: 模型矩阵（将顶点/法线变换至世界空间）
  lightDir: vec3f,       // [128..140) 12B: 平行光照射方向（世界空间，由光源指向场景）
  _pad0: f32,            // [140..144)  4B: 显式对齐填充（凑齐 16B）
  cameraPos: vec3f,      // [144..156) 12B: 相机世界空间位置
  _pad1: f32,            // [156..160)  4B: 显式对齐填充（凑齐 16B）
  baseColor: vec4f,      // [160..176) 16B: 亮部固有色 (RGBA)
  shadowColor: vec4f,    // [176..192) 16B: 暗部卡通阴影色 (RGBA)
};

@group(0) @binding(0) var<uniform> uniforms: ToonUniforms;

struct VertexInput {
  @location(0) position: vec3f, // 对应 VertexBuffer offset = 0B
  @location(1) normal: vec3f,   // 对应 VertexBuffer offset = 12B
  @location(2) uv: vec2f,       // 对应 VertexBuffer offset = 24B
};

struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) worldNormal: vec3f,
  @location(1) worldPos: vec3f,
  @location(2) uv: vec2f,
};

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;

  // 1. 使用 uniforms.mvpMatrix 将局部坐标 vec4f(input.position, 1.0) 变换为裁剪空间坐标，赋值给 output.position
  let pos4: vec4f = vec4f(input.position, 1.0);
  output.position = uniforms.mvpMatrix * pos4;

  // 2. 使用 uniforms.modelMatrix 将局部坐标变换到世界空间，提取 .xyz 赋值给 output.worldPos
  let wld4: vec4f = uniforms.modelMatrix * pos4;
  output.worldPos = wld4.xyz;

  // 3. 使用 uniforms.modelMatrix 将局部法线 vec4f(input.normal, 0.0) 变换到世界空间（注意 w 分量为 0.0 以忽略平移），赋值给 output.worldNormal
  let nor4: vec4f = vec4f(input.normal, 0.0);
  output.worldNormal = (uniforms.modelMatrix * nor4).xyz;

  // 4. 透传纹理坐标 input.uv 到 output.uv
  output.uv = input.uv;

  _ = input;
  _ = uniforms.mvpMatrix;
  return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
  // 1. 对插值后的世界法线 input.worldNormal 执行 normalize() 得到单位法线 N
  let unit_point_normal = normalize(input.worldNormal);

  // 2. 对 -uniforms.lightDir 执行 normalize() 得到指向光源的单位向量 L（因为 lightDir 表示光线照射方向）
  let to_light_unit_normal = normalize(-uniforms.lightDir);

  // 3. 计算兰伯特余弦值 NdotL = dot(N, L)，或半兰伯特 halfLambert = NdotL * 0.5 + 0.5
  let NdotL: f32 = dot(unit_point_normal, to_light_unit_normal);

  // 4. 使用 smoothstep(edge0, edge1, x) 构造硬切且轻微抗锯齿的二阶卡通明暗系数（例如对 halfLambert 在 0.48~0.50 之间过渡）
  let shader_light: f32 = smoothstep(-0.02, 0.02, NdotL);

  // 5. 使用 mix(uniforms.shadowColor.rgb, uniforms.baseColor.rgb, factor) 混合暗部阴影色与亮部固有色
  let shader_color = mix(uniforms.shadowColor.rgb, uniforms.baseColor.rgb, shader_light);

  //
  // - 计算视线向量 V = normalize(uniforms.cameraPos - input.worldPos)
  let vision_unit = normalize(uniforms.cameraPos - input.worldPos);

  // - 边缘光：利用 1.0 - max(dot(N, V), 0.0) 配合 smoothstep 提取轮廓边缘并叠加亮色
  let vision_normal_cos = max(dot(unit_point_normal, vision_unit), 0.0);
  //分析：越边缘，那 vision_normal_cos 越小。那 1 - vision_normal_cos 越大。
  // 1 - vision_normal_cos 体现“提供高光”的趋势。
  let rim = smoothstep(0.65, 0.72, 1.0 - vision_normal_cos) * shader_light;

  // - 硬高光：计算半程向量 H = normalize(L + V)，对 pow(max(dot(N, H), 0.0), shininess) 做 smoothstep 硬切
  let half_vec = normalize(to_light_unit_normal + vision_unit);
  let phon = pow(max(dot(half_vec, unit_point_normal), 0.0), 32.0);
  let spec = smoothstep(0.48, 0.52, phon) * shader_light;

  _ = input;
  // 占位输出（品红色提示尚未完成片元着色器填空）

  let final_color = shader_color + vec3f(1.0, 0.96, 0.92) * (spec * 0.45 + rim * 0.35);

  return vec4f(final_color, 1.0);
}
