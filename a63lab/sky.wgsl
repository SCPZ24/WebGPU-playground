// Baked only on a lighting change. Sculpt banks of cumulus, then integrate density and
// transmittance to the sun in 3D. Noise is a small, wrapping random lattice.
@group(0) @binding(2) var lattice: texture_3d<f32>;
fn n3(p: vec3f) -> f32 {return textureSampleLevel(lattice,linear,p/128.,0.).r-.5;}
fn puff(p: vec3f, x: f32, y: f32, z: f32, r: f32) -> f32 {
  return r-distance(p,vec3f(x*aspect,y,z));
}
fn form(p: vec3f) -> f32 {
  var a = puff(p,.771,.248,.02,.142);
  a = max(a,puff(p,.719,.291,-.021,.099));
  a = max(a,puff(p,.748,.233,-.09,.067));
  a = max(a,puff(p,.792,.303,-.115,.073));
  a = max(a,puff(p,.821,.242,-.058,.059));
  a = max(a,puff(p,.676,.295,-.032,.051));
  a = max(a,puff(p,.65,.32,.018,.046));
  a = max(a,puff(p,.813,.335,-.007,.149));
  a = max(a,puff(p,.877,.344,.036,.107));
  a = max(a,puff(p,.673,.373,.018,.092));
  a = max(a,puff(p,.757,.392,-.062,.134));
  a = max(a,puff(p,.571,.473,.048,.104));
  a = max(a,puff(p,.618,.452,.012,.071));
  a = max(a,puff(p,.959,.453,.04,.164));
  a = max(a,puff(p,.096,.355,.02,.145));
  a = max(a,puff(p,.182,.395,-.06,.117));
  a = max(a,puff(p,.236,.438,.016,.093));
  a = max(a,puff(p,.247,.393,.05,.111));
  a = max(a,puff(p,.291,.395,-.078,.055));
  a = max(a,puff(p,.319,.413,-.024,.089));
  a = max(a,puff(p,.355,.43,.046,.107));
  a = max(a,puff(p,.434,.373,.051,.065));
  a = max(a,puff(p,.548,.399,.04,.058));
  a = max(a,puff(p,.387,.472,.03,.069));
  return max(a,.051-length((p-vec3f(.92,.495,.0))*vec3f(.052,1.,1.)));
}
fn density(p: vec3f) -> f32 {
  let q = p*13.2;
  return form(p)+.105*n3(q)+.065*n3(q*2.08)+.034*n3(q*4.17)+.018*n3(q*8.62)+.009*n3(q*17.4)+.004*n3(q*35.1);
}
fn clouds(uv: vec2f) -> vec4f {
  var p = vec3f(uv.x*aspect,uv.y,-.236);
  if (form(vec3f(p.xy,0)) < -.098) {return vec4f(0);}
  var trans = 1.;
  var col = vec3f(0);
  let light = normalize(vec3f(select(-.86,.86,uv.x<sun().x),mix(-.64,.258,frame.dusk),.65));
  for(var i=0; i<104; i++) {
    let bounds = form(p);
    if(bounds > -.083) {
      let d = density(p);
      if(d > -.005) {
        let alpha = .92*smoothstep(-.005,.009,d);
        var occlusion = 0.;
        var step = .005;
        for(var j=0; j<7; j++) {
          let h = density(p+light*step);
          occlusion += smoothstep(-.004,.018,h)*step;
          step *= 1.87;
        }
        let direct = exp(-32.*occlusion);
        let up = clamp((.52-uv.y)*2.8,0.,1.);
        var shade = mix(vec3f(.295,.491,.881),vec3f(.647,.748,1.055),up);
        shade += .107*smoothstep(.016,.16,direct);
        let bright = mix(vec3f(.97,1.015,1.08),vec3f(1.36,1.32,1.19),direct);
        shade = mix(shade,bright,.49*direct+.51*smoothstep(.19,.56,direct));
        if(frame.dusk==1.) {
          let fill = mix(vec3f(.65,.244,.396),vec3f(.174,.167,.429),up);
          let mid = mix(vec3f(.96,.415,.262),vec3f(.655,.271,.546),up);
          let edge = mix(vec3f(1.45,.842,.41),vec3f(1.187,.435,.388),up);
          shade = mix(fill,mid,smoothstep(.005,.29,direct));
          shade = mix(shade,edge,smoothstep(.29,.88,direct));
        }
        col += trans*alpha*shade;
        trans *= 1.-alpha;
      }
    }
    p.z += max(.0048, -bounds-.069);
    if (p.z>.237 || trans<.015) {break;}
  }
  return vec4f(col,1.-trans);
}
fn hills(uv: vec2f, background: vec3f) -> vec3f {
  var c = background;
  for(var i=0; i<4; i++) {
    let f = f32(i);
    let x = uv.x*aspect*2.42+13.42*f;
    let edge = abs(uv.x-.48)*2.;
    let height = .473+.058*f-.079*edge*edge + .27*(fbm(vec2f(x,f))-.45);
    let trees = .009*fbm(vec2f(x*47.,f))+.006*noise(vec2f(x*214.,f))+.003*noise(vec2f(x*487.,f));
    let depth = uv.y-height+trees;
    let forest = fbm(uv*vec2f(353.,146.)+f*25.);
    let slope = fbm(vec2f(uv.x*20.+uv.y*9.,uv.y*12.+f*21.))+.38*(forest-.5);
    var m = mix(vec3f(.455,.63,.916),vec3f(.016,.314,.508),f*.31);
    m += vec3f(.027,.15,.09)*(.32+.36*f)*(.6*smoothstep(.47,.515,slope)+.48*forest);
    let haze = smoothstep(.484+f*.04,.56+.032*f,uv.y+.052*slope);
    m = mix(m,vec3f(.708,.95,1.),.65*haze+.32*exp(-14.*f*f));
    if(frame.dusk==1.) {
      let violet = mix(vec3f(.53,.237,.436),vec3f(.059,.087,.239),f*.33);
      let mist = mix(vec3f(1.,.513,.389),vec3f(.472,.258,.47),f*.33);
      m = mix(violet,mist,.69*haze+.135*slope+.20*exp(-14.*f*f));
    }
    c = mix(c,m,smoothstep(-.001,.001,depth));
  }
  return c;
}
@fragment fn sky(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / vec2f(2304,1296);
  let y = uv.y;
  let t = pow(clamp(y*1.76,0.,1.),.73);
  var c = mix(vec3f(.026,.106,.452),vec3f(.015,.565,1.01),smoothstep(.0,.64,t));
  c = mix(c,vec3f(.88,1.,1.04),t*t);
  if(frame.dusk==1.) {
    c = mix(vec3f(.032,.045,.211),vec3f(.143,.38,.744),smoothstep(-.04,.234,y));
    c = mix(c,vec3f(.926,.386,.468),smoothstep(.161,.399,y));
    c = mix(c,vec3f(1.434,.778,.367),smoothstep(.282,.47,y));
    let point = fract(pos.xy/19.)-.5;
    let star = hash(floor(pos.xy/19.));
    c += step(.931,star)*exp(-dot(point,point)*512.)*(1.-smoothstep(.01,.229,y))*.9;
  }
  let high = vec2f(uv.x*19.7,(y+.26*uv.x-.068*uv.x*uv.x)*108.);
  let cirrus = fbm(high+fbm(high*.19)*6.);
  c += mix(vec3f(.36,.36,.29),vec3f(.32,.104,.185),frame.dusk)*smoothstep(.58,.91,cirrus)*(1.-smoothstep(.067,.34,y));
  let trail = abs(y-.351+uv.x*.56+.0011*noise(uv*138.));
  c += mix(vec3f(.67,.66,.57),vec3f(.75,.193,.224),frame.dusk)*(1.-smoothstep(.0004,.0038-.003*uv.x,trail))*smoothstep(.11,.47,uv.x);
  let silk = fbm(uv*vec2f(32.,145.)+4.*fbm(uv*16.));
  c = mix(c,mix(vec3f(.89,.984,1.08),vec3f(1.18,.504,.37),frame.dusk),smoothstep(.59,.81,silk)*smoothstep(.175,.39,y)*.91);
  let bank = clouds(uv);
  c = c*(1.-bank.a)+bank.rgb;
  let horizon = smoothstep(.36,.58,y);
  c = mix(c,mix(vec3f(.92,1.,1.08),vec3f(1.38,.629,.287),frame.dusk),.84*horizon);
  if(y>.19) {c = hills(uv,c);}
  let toSun = (uv-sun())*vec2f(aspect,1);
  let radius = length(toSun);
  if (frame.dusk==1.) {
    c += vec3f(.974,.457,.067)*exp(-radius*6.1)+vec3f(2.7,1.69,.54)*exp(-radius*21.);
  } else {
    c += vec3f(.72,.509,.25)*exp(-radius*7.8)+vec3f(1.33,.71,.36)*exp(-radius*28.);
  }
  c += vec3f(2.6,2.,1.7)*(1.-smoothstep(.029,.031,radius));
  return vec4f(c,1.);
}
