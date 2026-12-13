@group(0) @binding(2) var image: texture_2d<f32>;
@group(0) @binding(3) var glow: texture_2d<f32>;
@group(0) @binding(4) var branch: texture_2d<f32>;
@group(0) @binding(5) var flowers: texture_2d<f32>;
@group(0) @binding(6) var starscape: texture_2d<f32>;
@group(0) @binding(7) var nightGlow: texture_2d<f32>;

override stepX: f32 = 1.;
override stepY: f32 = 0.;
@fragment fn diffuse(@builtin(position) pos:vec4f) -> @location(0) vec4f {
  let step=vec2f(stepX,stepY)/frame.screen*4.;
  let uv=pos.xy*4./frame.screen;
  var sum=vec3f(0);
  var weight=0.;
  for (var i=-16;i<=16;i++) {
    let t=f32(i);
    let k=exp(-sq(t*.142))+.92*exp(-sq(t*.51));
    var c=textureSampleLevel(image,linear,uv+t*step,0.).rgb;
    if stepX>0. {
      c*=smoothstep(.68,1.34,max(max(c.r,c.g),c.b));
    }
    sum+=c*k;
    weight+=k;
  }
  return vec4f(sum/weight,1.);
}

fn sparkle(d:vec2f) -> f32 {
  let v=mat2x2f(.97,.24,-.24,.97)*d;
  let r=length(v);
  return exp(-r*.065)*.53+.79*exp(-abs(v.x*v.y)*.06-r*.038);
}
fn pollen(p:vec2f) -> f32 {
  let t=frame.time;
  let cell=p/105.+vec2f(-.073,.026)*t;
  let id=floor(cell);
  let h=hash(id);
  let pos=(fract(cell)-.5)*105.-vec2f(cos(h*32.+t*.36),sin(h*92.+t*.64))*23.;
  let glow=sq(sat(sin(1.87*t+h*74.)))*smoothstep(.48,1.,h);
  let d=length(pos);
  return (exp(-sq(d/1.42))+.27*exp(-d*.185))*glow;
}
fn meteor(p:vec2f) -> vec3f {
  let t=fract(frame.time/13.)*13.;
  let delta=(p-vec2f(1120,54))-vec2f(-477.,224.)*t;
  let d=abs(dot(delta,vec2f(.425,.905)));
  let x=dot(delta,vec2f(.905,-.425));
  let streak=(exp(-sq(d/.89))+.21*exp(-d*.23))*sat(1.-x/357.)*smoothstep(-2.,0.,x);
  let core=exp(-length(delta)*.25);
  return vec3f(.51,.86,1.15)*(streak+core*1.65)*smoothstep(0.,.36,t)*(1.-smoothstep(.57,1.35,t));
}
// Let a jet drift across the blue gap, then slip behind the cumulus.
fn contrail(p:vec2f) -> vec3f {
  let travel=fract(frame.time/265.+.66)*1170.;
  let d=p-vec2f(740,317)+vec2f(.902,-.432)*(travel-772.2);
  let t=dot(d,vec2f(.902,-.432));
  let away=dot(d,vec2f(.432,.902));
  if abs(away)>74. || t< -10. {return vec3f(0);}
  let plume=fbm(p*.039+frame.time*.02);
  let r=abs(away+(plume-.5)*t*.034+.000029*t*t);
  let line=exp(-sq((r-.87)/(1.06+max(0.,t)*.009)));
  let trail=vec3f(.75,.61,.41)*line*smoothstep(0.,6.,t)*mix(1.,plume,smoothstep(15.,340.,t));
  return (trail+vec3f(1.6)*exp(-length(d)*.76))*(1.-smoothstep(1020.,1165.,travel));
}

@fragment fn finish(@builtin(position) pos:vec4f) -> @location(0) vec4f {
  let uv=pos.xy/frame.screen;
  let staged=frame.stage>.5;
  if staged && frame.stage<3.5 {
    let dayScene=textureSampleLevel(image,linear,uv,0.).rgb;
    let nightScene=textureSampleLevel(starscape,linear,uv,0.).rgb;
    return vec4f(mix(dayScene,nightScene,frame.night),1.);
  }
  let p=design(uv);
  var c=vec3f(0);
  let t=frame.time;
  let q=heavens(uv);
  let local=vec2f(sin(t*.91+q.y*.017),cos(t*.81+q.x*.014));
  let upper=vec2f(uv.x*frame.extent.x,uv.y*frame.extent.y)*(1600./clamp(frame.extent.x,1100.,2050.));
  let leaves=textureSampleLevel(branch,linear,crownUV(upper+local*1.7),0.);
  let bush=textureSampleLevel(flowers,linear,(p+vec2f(480,-768)+local*.74)/vec2f(2560,256),0.);
  if staged && frame.stage<4.5 {
    var dayEnv=textureSampleLevel(image,linear,uv,0.).rgb;
    dayEnv=mix(dayEnv,bush.rgb,bush.a);
    dayEnv=mix(dayEnv,leaves.rgb,leaves.a);
    var nightEnv=textureSampleLevel(starscape,linear,uv,0.).rgb;
    nightEnv=mix(nightEnv,bush.rgb*vec3f(.35,.33,.53)+vec3f(.015,.012,.047),bush.a);
    nightEnv=mix(nightEnv,leaves.rgb*vec3f(.07,.15,.33)+vec3f(.004,.007,.026),leaves.a);
    return vec4f(mix(dayEnv,nightEnv,frame.night),1.);
  }
  if frame.night>0. {
    let scene=textureSampleLevel(starscape,linear,uv,0.);
    let blur=textureSampleLevel(nightGlow,linear,uv,0.).rgb;
    let neighbor=textureSampleLevel(starscape,linear,uv+vec2f(2.,1.)/frame.screen,0.).b;
    let twinkle=sin(t*2.1+p.x*.026+p.y*.095)*sin(t*.8+p.y*.067);
    c=scene.rgb*(1.+smoothstep(.18,.65,scene.b-neighbor)*.52*twinkle*(1.-scene.a));
    c+=meteor(q)*(1.-scene.a);
    c+=blur*vec3f(.6,.49,.42);
    c+=vec3f(1.,.64,.32)*(.33*sparkle((p-vec2f(1378,213))*.7)+.28*sparkle(p-vec2f(802,748)));
    c=mix(c,bush.rgb*vec3f(.35,.33,.53)+vec3f(.015,.012,.047),bush.a);
    c=mix(c,leaves.rgb*vec3f(.07,.15,.33)+vec3f(.004,.007,.026),leaves.a);
    c+=vec3f(1.,.93,.35)*pollen(p)*smoothstep(580.,860.,p.y);
  }
  let night=c;
  if frame.night<1. {
    let scene=textureSampleLevel(image,linear,uv,0.);
    let blur=textureSampleLevel(glow,linear,uv,0.).rgb;
    c=scene.rgb+contrail(q)*(1.-scene.a)+blur*.074;
    c=mix(c,bush.rgb,bush.a);
    c=mix(c,leaves.rgb,leaves.a);
    let flare=distance(upper,vec2f(188,-57));
    c+=vec3f(1.,.91,.55)*(.83*exp(-flare*.006)+.116*exp(-flare*.0025));
    c+=vec3f(.61,.88,1.)*(.61*sparkle((p-vec2f(730,492))*.84)+.52*sparkle(p-vec2f(513,691))+.31*sparkle(p-vec2f(1220,126)));
    let ghost=vec2f(upper.x,upper.y*.95);
    c+=vec3f(.018,.073,.078)*(1.-smoothstep(37.,45.,distance(ghost,vec2f(1018,648))));
    c+=vec3f(.11,.052,.063)*(1.-smoothstep(12.,19.,distance(ghost,vec2f(1186,778))));
    c+=vec3f(1.,.97,.74)*pollen(p)*smoothstep(235.,720.,p.y)*.7;
  }
  c=mix(c,night,frame.night);
  // Highlight shoulder, lens falloff and fine film grain.
  let hi=max(c-.9,vec3f(0));
  c=min(c,vec3f(.9))+.1*(1.-exp(-hi*9.));
  c*=1.-.19*dot(uv-.5,uv-.5);
  c+=(hash(pos.xy)-.5)*.015;
  return vec4f(c,1);
}
