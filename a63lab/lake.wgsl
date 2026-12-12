@group(0) @binding(2) var sky: texture_2d<f32>;
@group(0) @binding(3) var reflection: texture_2d<f32>;
@group(0) @binding(4) var village: texture_2d<f32>;

fn landscape(uv: vec2f) -> vec3f {
  // Slowly advect the middle cloud deck; keep the sun and mountain ridge fixed.
  let mask = smoothstep(.13,.26,uv.y)*(1.-smoothstep(.28,.43,uv.y));
  let flow = .009*sin(frame.time*.095+uv.x*4.2)*mask;
  return textureSampleLevel(sky,linear,uv+vec2f(flow,.15*flow),0.).rgb;
}
fn swifts(uv: vec2f) -> f32 {
  let t = frame.time;
  let x = .61+.17*sin(.034*t);
  if (abs(uv.x-x)>.09 || uv.y>.34) { return 0.; }
  var ink = 0.;
  for (var i=0; i<5; i++) {
    let k = f32(i);
    let id = hash(vec2f(k,3.));
    let center = vec2f(x+k*.015-.014+.008*sin(t*.39+k),.181+id*.078-.036*cos(.31*t+k*.27));
    let d = (uv-center)*vec2f(aspect,1.);
    let p = d/(.006+.008*id);
    let flap = sin(t*(3.8+id)+k*3.)*.34;
    let a = abs(p.x);
    let y = p.y+.105*p.x+a*(1.28-.92*a+flap);
    let wing = (1.-smoothstep(.89,1.,a))*(1.-smoothstep(.03,.168,abs(y)+.079*a));
    ink = max(ink,wing);
  }
  return ink;
}
// Subpixel, short-lived points in the sun's reflection. The long cross is only
// visible on a small fraction of the wave crests, not every bright pixel.
fn glints(uv: vec2f) -> f32 {
  let p = uv*vec2f(15.,11.);
  let cell = floor(p);
  let n = hash(cell);
  let pulse = pow(max(0.,sin(frame.time*(1.52+n*1.91)+n*68.)),19.);
  let offset = vec2f(n,hash(cell+62.));
  let d = abs(fract(p)-.2-.6*offset)*vec2f(1.36,1.)*(1.13+.86*offset.y);
  let crossLight = exp(-min(d.x,d.y)*102.-length(d)*11.);
  return pulse*(3.5*crossLight+1.7*exp(-length(d)*34.));
}
fn lake(uv: vec2f) -> vec3f {
  let t = frame.time;
  let depth = smoothstep(shore,1.,uv.y);
  let q = vec2f((uv.x-.5)*61., -350.) / (uv.y*1.6-.32);
  let a = noise(q+vec2f(.34,.57)*t);
  let b = noise(q*vec2f(1.7,2.1)+vec2f(-.56,.61)*t);
  let ripple = (a-.5)*1.28+(b-.5)*.7;
  let shift = vec2f((b-.5)*.007,ripple*.027)*(.16+.94*depth);
  let mirrored = textureSampleLevel(reflection,linear,screenCoord(uv+shift),0.);
  let cloud = landscape(vec2f(uv.x,shore-(uv.y-shore)*1.4)+shift*1.58);
  var c = mix(vec3f(.099,.592,.918),vec3f(.008,.732,.742),depth);
  c = mix(c,cloud*vec3f(.72,.94,1.),.42);
  c = c*(1.-.82*mirrored.a)+mirrored.rgb*vec3f(.54,.7,.81);
  c += vec3f(.02,.11,.142)*ripple;
  let path = exp(-abs(uv.x-sun().x)*19.);
  let glitter = smoothstep(.59,.69,ripple);
  c += vec3f(1.,.975,.82)*(path*.19+glitter*(.58+path*2.3));
  c += vec3f(.25,.42,.48)*(1.-smoothstep(.001,.004+.006*a,uv.y-shore));
  // A shallow, dark skirt and a fine rim of light where paint meets water.
  let bank = textureSampleLevel(village,linear,screenCoord(uv-vec2f(.0,.007+.005*ripple)),0.).a;
  c *= 1.-.22*max(bank,0.);
  c += max(0.,bank)*smoothstep(.07,.24,ripple)*.58;
  let r = length((uv-vec2f(.732,.784))*vec2f(1.,3.3));
  let ring = smoothstep(.87,.98,sin(r*364.-t*4.+ripple*2.));
  c += vec3f(.61,.91,1.)*(.68*ring+.57*a)*(1.-smoothstep(.016,.059,r));
  let sparks = glints(uv);
  c += sparks*vec3f(1.28,1.12,.976);
  if (frame.dusk==1.) {
    let violet = mix(vec3f(.384,.214,.449),vec3f(.053,.114,.317),depth);
    c = violet*.65 + min(cloud,vec3f(1.5))*vec3f(.52,.472,.56);
    c = c*(1.-.875*mirrored.a)+mirrored.rgb*vec3f(.825,.752,.83);
    c += vec3f(.125,.116,.09)*ripple;
    let band = exp(-abs(uv.x-sun().x+ripple*.073)*23.);
    c += vec3f(1.92,.721,.183)*(band*(.58+ripple)+glitter*(.165+path*1.5));
    c += vec3f(1.,.527,.25)*(.26*ring*(1.-smoothstep(.016,.059,r))+sparks);
  }
  return c;
}
fn scene(st: vec2f, uv: vec2f) -> vec4f {
  let ink = textureSampleLevel(village,linear,st,0.);
  if (frame.mode==1. || (uv.x>.193 && uv.x<.798) || uv.y>1.) {return ink;}
  // Small disk of confusion on the two framing trees and rocks only.
  let low = frame.low > .5;
  let taps = select(12, 6, low);
  let stepScale = select(1., 2., low);
  var sum = ink;
  var near = ink.a<0.;
  for (var i=0; i<taps; i++) {
    let fi = f32(i)*stepScale;
    let a = fi*2.4;
    let delta = vec2f(cos(a)/aspect,sin(a))*sqrt(fi+1.)*.00103;
    let tap = textureSampleLevel(village,linear,st+delta*frame.scale,0.);
    near = near || tap.a<0.;
    sum += vec4f(tap.rgb,abs(tap.a));
  }
  sum.a += abs(ink.a)-ink.a;
  return select(ink,sum/f32(taps+1),near);
}
@fragment fn composite(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let st = pos.xy/frame.size;
  let uv = filmCoord(st);
  let ink = scene(st,uv);
  var c = ink.rgb;
  if(abs(ink.a)<1.) {
    var back = landscape(uv);
    if (uv.y>shore){ back = lake(uv); }
    else {back = mix(back,vec3f(.06,.15,.36),.84*swifts(uv));}
    c += back*(1.-abs(ink.a));
  }
  return vec4f(max(c,vec3f(0.)),1);
}
