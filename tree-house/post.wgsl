struct Screen { @builtin(position) clip: vec4f, @location(0) uv: vec2f }
@vertex fn quad(@builtin(vertex_index) i: u32) -> Screen {
  let p=vec2f(f32((i<<1)&2),f32(i&2));
  return Screen(vec4f(p*2.-1.,0,1),vec2f(p.x,1.-p.y));
}

// The scene stores paint-space radiance (unclamped) and axial distance.
// Downsampled highlights carry a fourth channel for light-shaft occlusion.
@group(0) @binding(0) var filterSampler: sampler;
@group(0) @binding(1) var inputTex: texture_2d<f32>;
@fragment fn bright(f: Screen) -> @location(0) vec4f {
  let pixel=1./vec2f(textureDimensions(inputTex));
  var b=vec4f(0.);
  for (var i=0; i<4; i++) {
    let offset=vec2f(f32(i&1),f32(i>>1))*2.-1.;
    let c=textureSampleLevel(inputTex,filterSampler,f.uv+offset*pixel,0.);
    let peak=max(c.r,max(c.g,c.b));
    let sky=smoothstep(17.,20.,c.a);
    let energy=max(peak-.87,0.)*mix(1.36,.164,sky);
    b+=vec4f(c.rgb*energy,sky*smoothstep(.54,1.1,c.g));
  }
  return .25*b;
}
@fragment fn blur(f: Screen) -> @location(0) vec4f {
  let step=1.62/vec2f(textureDimensions(inputTex));
  var b=vec4f(0.);
  for (var j=-2;j<=2;j++) {
    for (var i=-2;i<=2;i++) {
      let w=f32((3-abs(i))*(3-abs(j)));
      b+=w*textureSampleLevel(inputTex,filterSampler,f.uv+vec2f(f32(i),f32(j))*step,0.);
    }
  }
  return b/81.;
}

@group(0) @binding(1) var image: texture_2d<f32>;
@group(0) @binding(2) var linear: sampler;
@group(0) @binding(3) var small: texture_2d<f32>;
@group(0) @binding(4) var medium: texture_2d<f32>;
@group(0) @binding(5) var large: texture_2d<f32>;

fn soft(t:texture_2d<f32>,uv:vec2f) -> vec3f {
  let s=.86/vec2f(textureDimensions(t));
  let d=vec2f(s.x,-s.y);
  return (textureSampleLevel(t,linear,uv+s,0.).rgb+textureSampleLevel(t,linear,uv-s,0.).rgb+
    textureSampleLevel(t,linear,uv+d,0.).rgb+textureSampleLevel(t,linear,uv-d,0.).rgb)*.25;
}
fn ink(uv:vec2f,pixel:vec2f,z:f32) -> f32 {
  var ao=0.;
  var line=0.;
  for (var i=0; i<10; i++) {
    let a=2.4*f32(i);
    let direction=vec2f(cos(a),sin(a))*pixel;
    let r=1.25+f32(i*i)*.178;
    let h=z-textureSampleLevel(image,linear,uv+r*direction,0.).a;
    ao+=smoothstep(.007,.068,h)*(1.-smoothstep(.25,.83,h));
    if (i<5) {
      let e=textureSampleLevel(image,linear,uv+direction,0.).a-z;
      line+=smoothstep(.045,.19,e);
    }
  }
  return min(.44,.047*ao+.058*line);
}
fn glare(uv:vec2f,aspect:vec2f,jitter:f32) -> vec3f {
  let sun=g.vp*vec4f(g.sun,0.);
  if (sun.w < .1) {return vec3f(0.);}
  let src=sun.xy/sun.w*vec2f(.5,-.5)+.5;
  let d=(uv-src)*aspect;
  let r=length(d);
  let visible=textureSampleLevel(small,linear,src,0.).a;
  var sum=0.;
  for (var i=0; i<20; i++) {
    let t=(f32(i)+jitter)*.044;
    sum+=textureSampleLevel(small,linear,mix(uv,src,t),0.).a;
  }
  let shaft=max(0.,sum*.05-.19)*exp(-r*2.22);
  let beam=exp(-abs(d.y)*390.-abs(d.x)*6.);
  let burst=pow(abs(cos(atan2(d.y,d.x)*5.+.02)),52.)*exp(-r*21.);
  var light=vec3f(1.,.63,.26)*(.13*shaft+.18*beam+.68*burst+.078*exp(-5.*r));
  if (g.noon>0.) {
    let ring=exp(-abs(r-.139)*204.);
    light=vec3f(.968,1.,1.07)*(.05*shaft+.138*beam+.49*burst+.056*exp(-6.*r))
         +vec3f(.028,.031,.052)*ring;
  }
  let axis=(src-.5)*aspect;
  let ghost=vec3f(.038,.15,.159)*exp(-34.*length(d+axis*1.47))+
    vec3f(.25,.089,.046)*exp(-58.*length(d+axis*1.26))+
    vec3f(.1,.18,.21)*exp(-185.*length(d+axis*1.85));
  return (light+ghost)*visible*(1.-smoothstep(.44,.66,max(abs(src.x-.5),abs(src.y-.5))));
}
@fragment fn finish(f:Screen) -> @location(0) vec4f {
  let uv=f.uv;
  let size=vec2f(textureDimensions(image));
  let s=textureSampleLevel(image,linear,uv,0.);
  if (g.original>0. || (g.stage>.5 && g.stage<4.5)) {return vec4f(s.rgb,1.);}
  let rand=fract(52.982*fract(dot(f.clip.xy,vec2f(.06711056,.00583715))));
  var c=s.rgb;
  if (s.a<17.) { c*=1.-ink(uv,1./size,s.a); }
  let bloom=.21*soft(small,uv)+.38*soft(medium,uv)+.51*soft(large,uv);
  c+=bloom*select(vec3f(.83,.61,.54),vec3f(.394,.511,.633),g.noon>0.);
  c+=glare(uv,vec2f(size.x/size.y,1.),rand);
  c=(c-.37)*1.069+.37;
  c*=1.-.32*dot(uv-.5,uv-.5);
  // Smooth shoulder for bright clouds without crushing the saturated shadows.
  let knee=vec3f(.813);
  c=min(knee,c)+.22*(1.-exp(-max(c-knee,vec3f(0.))*4.75));
  c+=(rand-.5)*.014;
  return vec4f(c,1.);
}
