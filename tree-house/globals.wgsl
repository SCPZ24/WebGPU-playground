struct Globals {
  vp: mat4x4f, inv: mat4x4f, light: mat4x4f,
  eye: vec3f, time: f32, sun: vec3f, original: f32, key: vec3f, yaw: f32, portrait: f32, noon: f32, stage: f32,
}
@group(0) @binding(0) var<uniform> g: Globals;
