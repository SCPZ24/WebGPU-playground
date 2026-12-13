// Work in a painter's extended sRGB palette; retain values above paper white
// until the final diffusion pass. Screen art is laid out in 1600x1000 units.
struct Frame {
  vp: mat4x4f,
  screen: vec2f,
  extent: vec2f,
  origin: vec2f,
  night: f32,
  time: f32,
  lightVP: mat4x4f,
  stage: f32,
}
@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var linear: sampler;

@vertex fn fullscreen(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  return vec4f(f32(i & 1u)*4.-1., f32(i & 2u)*2.-1., 0., 1.);
}
fn design(uv: vec2f) -> vec2f { return frame.origin + uv*frame.extent; }
fn heavens(uv: vec2f) -> vec2f {
  let center=frame.origin.x+.5*frame.extent.x;
  return vec2f(center+(uv.x-.5)*1000.*frame.extent.x/frame.extent.y,uv.y*1000.);
}
fn atlas(p: vec2f) -> vec2f {
  // Reserve overscan for panoramic windows instead of smearing edge texels.
  let d=p.x-800.;
  let overflow=max(0.,abs(d)-1024.);
  let x=clamp(d,-1024.,1024.)+sign(d)*overflow/(1.+overflow/256.);
  return vec2f(.5+x/2560.,p.y/1024.);
}
fn crownUV(p: vec2f) -> vec2f { return (p+vec2f(160,0))/vec2f(512,384); }
fn sat(x: f32) -> f32 { return clamp(x,0.,1.); }
fn sq(x: f32) -> f32 { return x*x; }
fn hash(p: vec2f) -> f32 {
  var q=fract(p.xyx*vec3f(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
fn noise(p: vec2f) -> f32 {
  let i=floor(p);
  let u=smoothstep(vec2f(0),vec2f(1),fract(p));
  return mix(mix(hash(i),hash(i+vec2f(1,0)),u.x),mix(hash(i+vec2f(0,1)),hash(i+1.),u.x),u.y);
}
fn fbm(p: vec2f) -> f32 {
  var v=p;
  var n=0.; var a=.51;
  for (var i=0;i<7;i++) {
    n += a*noise(v);
    v = mat2x2f(1.76,1.12,-1.12,1.76)*v + 16.3;
    a *= .5;
  }
  return n;
}
