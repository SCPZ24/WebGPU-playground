@group(0) @binding(0) var linear: sampler;
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var bloom: texture_2d<f32>;
@group(0) @binding(3) var<uniform> frame: array<vec4f,3>;
struct Quad { @builtin(position) pos:vec4f, @location(0) uv:vec2f }
@vertex fn quad(@builtin(vertex_index) index:u32) -> Quad {
  let xy=vec2f(f32((index<<1u)&2u),f32(index&2u));
  return Quad(vec4f(xy*2.-1.,0.,1.),vec2f(xy.x,1.-xy.y));
}
fn tap(uv:vec2f) -> vec3f { return textureSampleLevel(src,linear,uv,0.).rgb; }
fn down(uv:vec2f) -> vec3f {
  let d=.8/vec2f(textureDimensions(src));
  let e=d*vec2f(1.,-1.);
  return .25*(tap(uv+d)+tap(uv-d)+tap(uv+e)+tap(uv-e));
}
@fragment fn extract(q:Quad) -> @location(0) vec4f {
  let c=down(q.uv);
  return vec4f(c*smoothstep(.72,1.24,dot(c,vec3f(.27,.6,.13))),1.);
}
@fragment fn reduce(q:Quad) -> @location(0) vec4f { return vec4f(down(q.uv),1.); }
fn glow(uv:vec2f,l:f32) -> vec3f { return textureSampleLevel(bloom,linear,uv,l).rgb; }
fn disc(outer:f32, inner:f32, r:f32) -> f32 { return 1.-smoothstep(inner,outer,r); }
fn lens(p:vec2f) -> vec3f {
  let sun=frame[1].zw;
  let delta=p-sun;
  let x=abs(delta.x);
  let y=abs(delta.y);
  let streak=exp(-x*3.8)*(exp(-y*325.)+.4*exp(-y*57.));
  let angle=atan2(delta.y,delta.x+.0001);
  let star=pow(.5+.5*cos(angle*10.+.44),16.)*exp(-length(delta)*10.5);
  var light=vec3f(.38,.29,.25)*(streak+star);
  let image=length(p+sun*.84);
  light+=vec3f(.07,.061,.085)*disc(.087,.079,image)*smoothstep(.02,.086,image);
  light+=vec3f(.026,.104,.078)*disc(.026,.023,length(p+sun*.69));
  light+=vec3f(.13,.076,.051)*disc(.019,.013,length(p+sun*1.16));
  light+=vec3f(.053,.086,.047)*disc(.04,.022,length(p-sun*.48));
  let radius=length(delta);
  let fringe=abs(vec3f(radius)-vec3f(.756,.742,.725));
  light+=vec3f(.094,.068,.088)*exp(-fringe*71.)*smoothstep(.23,.68,-delta.x);
  return light;
}
@fragment fn finish(q:Quad) -> @location(0) vec4f {
  let uv=q.uv;
  if(frame[2].x>.5 && frame[2].x<4.5) { return vec4f(tap(uv),1.); }
  let r=uv-.5;
  let radius=dot(r,r);
  let coc=smoothstep(.165,.47,radius);
  let d=(.31+.97*coc)/vec2f(textureDimensions(src));
  let e=d*vec2f(1.,-1.);
  var c=.25*(tap(uv+d)+tap(uv-d)+tap(uv+e)+tap(uv-e));
  c+=.094*glow(uv,1.)+.074*glow(uv,2.5)+.125*glow(uv,4.2)+.083*glow(uv,5.);
  let dispersion=r*.0027*coc;
  c.r=mix(c.r,tap(uv+dispersion).r,coc*.53);
  c.b=mix(c.b,tap(uv-dispersion).b,coc*.53);
  c+=lens(r*vec2f(frame[0].w,-1.));
  c*=1.07-.64*radius;
  c+=vec3f(.023,-.002,.019)*(1.-smoothstep(.07,.55,c.g));
  // Soft shoulder: preserve the colour of the water around the solar disc.
  let peak=max(c-.82,vec3f(0.));
  c=min(c,vec3f(.82))+.19*(1.-exp(-peak*5.5));
  let grain=fract(52.982*fract(dot(q.pos.xy,vec2f(.06711,.005837))));
  return vec4f(c+(grain-.5)*.013,1.);
}
