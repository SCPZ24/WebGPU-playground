// ============================================================================
// 阶段一：3D 基础三渲二（Cel-Shading）着色器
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

// @group(0) @binding(0)：绑定当前绘制网格对应的 192B Uniform Buffer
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

  let worldPosition = uniforms.modelMatrix * vec4f(input.position, 1.0);
  output.position = uniforms.mvpMatrix * vec4f(input.position, 1.0);
  // 阶段一采用等比缩放+旋转，直接用 modelMatrix 变换法线方向（阶段二非等比缩放可升级为逆转置法线矩阵）
  output.worldNormal = (uniforms.modelMatrix * vec4f(input.normal, 0.0)).xyz;
  output.worldPos = worldPosition.xyz;
  output.uv = input.uv;

  return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
  // 光栅化插值后法线长度不再为 1，必须重新归一化
  let N = normalize(input.worldNormal);
  // lightDir 为光线传播方向，取反得到从表面指向光源的单位向量 L
  let L = normalize(-uniforms.lightDir);
  // 表面指向相机的视线向量 V（供边缘光与高光计算使用）
  let V = normalize(uniforms.cameraPos - input.worldPos);

  // 标准兰伯特 NdotL ∈ [-1, 1] 与半兰伯特 halfLambert ∈ [0, 1]
  let NdotL = dot(N, L);
  let halfLambert = NdotL * 0.5 + 0.5;

  // 使用极窄区间的 smoothstep 实现硬切且边缘抗锯齿的二阶卡通明暗交界线
  let toonRamp = smoothstep(0.48, 0.50, halfLambert);
  var finalColor = mix(uniforms.shadowColor.rgb, uniforms.baseColor.rgb, toonRamp);

  // ==========================================================================
  // // [TODO 实验区]：取消下方注释即可体验菲涅尔边缘光（Rim Light）与卡通硬高光！
  //
  // 1) 菲涅尔边缘光（Rim Light）：增强角色/物体轮廓立体感（仅在受光侧或全轮廓叠加）
  // let ndotv = max(dot(N, V), 0.0);
  // let rimMask = smoothstep(0.72, 0.78, 1.0 - ndotv) * toonRamp;
  // let rimColor = vec3f(1.0, 0.92, 0.85);
  // finalColor = mix(finalColor, rimColor, rimMask * 0.65);
  //
  // 2) 卡通硬边高光色块（Stylized Specular）：Blinn-Phong 半程向量 H + smoothstep 硬切
  // let H = normalize(L + V);
  // let ndoth = max(dot(N, H), 0.0);
  // let specMask = smoothstep(0.96, 0.97, pow(ndoth, 16.0)) * toonRamp;
  // finalColor += vec3f(0.35, 0.35, 0.38) * specMask;
  // ==========================================================================

  // 抑制未使用变量警告（当实验区注释保持关闭时保留 V 引用）
  _ = V;

  return vec4f(finalColor, uniforms.baseColor.a);
}
