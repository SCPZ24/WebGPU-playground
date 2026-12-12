// Coordinates on the 16:9 virtual film, y down. The projection and the sky share this gate.
const aspect = 1.77777778;
fn sun() -> vec2f { return mix(vec2f(.303,.154),vec2f(.302,.398),frame.dusk); }
const shore = .646;
struct Frame { size: vec2f, time: f32, mode: f32, scale: vec2f, center: vec2f, dusk: f32, low: f32 }
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var linear: sampler;

fn hash(p: vec2f) -> f32 {
  var q = fract(vec3f(p.xyx) * vec3f(.1031,.1030,.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
fn noise(p: vec2f) -> f32 {
  let f = fract(p);
  let u = f*f*(3.-2.*f);
  let i = floor(p);
  return mix(mix(hash(i),hash(i+vec2f(1,0)),u.x),mix(hash(i+vec2f(0,1)),hash(i+1.),u.x),u.y);
}
fn fbm(p: vec2f) -> f32 {
  let r = mat2x2f(1.63,1.21,-1.21,1.63);
  let q = r*p;
  let s = r*q;
  return .54*noise(p)+.26*noise(q)+.13*noise(s)+.07*noise(r*s);
}
fn fbmFast(p: vec2f) -> f32 {
  if (frame.low > .5) {
    let r = mat2x2f(1.63,1.21,-1.21,1.63);
    return .675*noise(p)+.325*noise(r*p);
  }
  return fbm(p);
}
fn lum(c: vec3f) -> f32 {return dot(c,vec3f(.24,.66,.1));}
fn filmCoord(uv: vec2f) -> vec2f { return (uv-frame.center)/frame.scale+.5; }
fn screenCoord(film: vec2f) -> vec2f { return (film-.5)*frame.scale+frame.center; }
@vertex fn fullscreen(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(vec2f(f32((i<<1u)&2u),f32(i&2u))*2.-1.,0.,1.);
}
