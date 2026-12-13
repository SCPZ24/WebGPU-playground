// Independent glTF base-color preview. No wind, palette replacement, shadow
// map, sky, color grading or other NPR passes. Only the camera is shared.
@group(0) @binding(0) var<uniform> vp: mat4x4f;
@group(0) @binding(1) var atlas: texture_2d_array<f32>;
@group(0) @binding(2) var linearSampler: sampler;
@group(0) @binding(3) var extra: texture_2d_array<f32>;
@group(0) @binding(4) var<storage, read> materials: array<vec4f>;

struct Surface {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) uv: vec2f,
  @location(2) @interpolate(flat) material: vec4f,
}

@vertex fn originalVS(@location(0) p: vec3f, @location(1) n: vec3f,
                      @location(2) uv: vec2f, @location(3) id: f32) -> Surface {
  return Surface(vp * vec4f(p, 1.), n, uv, materials[u32(id)]);
}

@fragment fn originalFS(s: Surface) -> @location(0) vec4f {
  let layer = i32(s.material.w);
  let dx = dpdx(s.uv);
  let dy = dpdy(s.uv);
  var texel = vec3f(1.);
  let sharedLayers = i32(textureNumLayers(atlas));
  if (layer >= sharedLayers) {
    texel = textureSampleGrad(extra, linearSampler, s.uv, layer - sharedLayers, dx, dy).rgb;
  } else if (layer >= 0) {
    texel = textureSampleGrad(atlas, linearSampler, s.uv, layer, dx, dy).rgb;
  }
  // Neutral diffuse lighting so that shapes remain legible on untextured parts.
  let diffuse = max(dot(normalize(s.normal), normalize(vec3f(-.5, .8, .7))), 0.);
  let linear = s.material.rgb * (.32 + .68 * diffuse);
  return vec4f(texel * pow(linear, vec3f(1. / 2.2)), 1.);
}
