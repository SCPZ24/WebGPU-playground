struct Frame {
  vp: mat4x4f,
  inverse: mat4x4f,
  light: mat4x4f,
  eye: vec4f,
  sun: vec4f,
  size: vec4f, // render width, height, seconds, dusk flag
  lowPower: f32,
  stage: f32, // 0 = final, 1..5 = documentary build-up
}
@group(0) @binding(0) var<uniform> u: Frame;
@group(0) @binding(1) var atlas: texture_2d_array<f32>;
@group(0) @binding(2) var linearSampler: sampler;
@group(0) @binding(3) var shadowMap: texture_depth_2d;
@group(0) @binding(4) var compareSampler: sampler_comparison;
@group(0) @binding(5) var scene: texture_2d<f32>;

@group(0) @binding(6) var clouds: texture_2d<f32>;
fn hash(q:vec2f)->f32 {
  var p=fract(q.xyx*vec3f(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
fn noise(p:vec2f)->f32 {
  let i=floor(p);
  let f=smoothstep(vec2f(0.),vec2f(1.),fract(p));
  return mix(mix(hash(i),hash(i+vec2f(1,0)),f.x),mix(hash(i+vec2f(0,1)),hash(i+1.),f.x),f.y);
}
fn fbm(x:vec2f)->f32 {
  var p=x;
  var v=0.;
  var a=.5;
  let octaves = select(6, 4, u.lowPower > .5);
  for (var i=0; i<octaves; i++) {
    v+=a*noise(p); a*=.52;
    p=mat2x2f(1.72,1.13,-1.13,1.72)*p+3.2;
  }
  return v;
}
struct Interpolated {
  @builtin(position) clip: vec4f,
  @location(0) p: vec3f,
  @location(1) normal: vec3f,
  @location(2) uv: vec2f,
  @location(3) @interpolate(flat) id: u32,
}
@vertex fn shadowVS(@location(0) p:vec3f) -> @builtin(position) vec4f {
  return u.light * vec4f(p,1);
}
@vertex fn meshVS(@location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f, @location(3) id:f32) -> Interpolated {
  var pos=p;
  let time=u.size.z;
  if (id>=72.) {
    let k=uv.y;
    let f=fract(k*281.68);
    let phi=63.*k+time*(.77+f);
    let leaf=id==72.;
    let speed=select(.019,.063,leaf)*(.65+f*.7);
    let center=vec3f(5.95-6.*fract(k+time*speed),
      5.33-2.15*fract(k*91.36+time*speed*.64)+.084*sin(phi),
      -5.2+f*select(5.2,3.08,leaf)+.18*cos(phi*.71));
    let angle=phi*.76+.3*sin(phi);
    let s=sin(angle);
    let c=cos(angle);
    let local=mat2x2f(c,s,-s,c)*vec2f(p.x,p.y*select(1.,cos(phi),leaf));
    pos=center+vec3f(local,p.y*sin(phi));
  } else if (id>=64.) {
    let wind=sin(2.1*time-p.x*4.7+p.z*3.)+.46*sin(3.7*time+p.z*5.-p.x*6.7);
    let weight=select(smoothstep(3.55,3.96,p.y)*.024,.029,id==71.);
    pos+=weight*vec3f(-wind,.15*wind,.25*wind);
  }
  return Interpolated(u.vp * vec4f(pos,1),p,n,uv,u32(id));
}
fn sunlight(p: vec3f, n: vec3f) -> f32 {
  let s = u.light * vec4f(p + n*0.002, 1);
  let st = s.xy * vec2f(0.5,-0.5)+0.5;
  if (any(abs(s.xy)>=vec2f(1.))) {return 1.;}
  if (u.lowPower > .5) {
    return textureSampleCompareLevel(shadowMap,compareSampler,st,s.z-0.000035);
  }
  var test = 0.;
  for (var i=-1;i<=1;i++) {
    for (var j=-1;j<=1;j++) {
      test += textureSampleCompareLevel(shadowMap,compareSampler,st+vec2f(f32(i),f32(j))/4096.,s.z-0.000035)/9.;
    }
  }
  return test;
}
fn pigment(id: u32, uv: vec2f, dx:vec2f, dy:vec2f) -> vec3f {
  switch id {
    case 0u,11u:{return vec3f(0.79,0.75,0.65);}
    case 10u:{return vec3f(.88,.48,.34)*(.6+textureSampleGrad(atlas,linearSampler,uv,0,dx,dy).r);}
    case 2u:{return vec3f(.58,.8,.23);}
    case 3u:{return vec3f(.93,.75,.57);}
    case 4u,12u:{return vec3f(.14,.24,.33);}
    case 5u:{return vec3f(.33,.75,.95);}
    case 6u,14u:{return vec3f(.86,.65,.51);}
    case 7u,9u:{return vec3f(.45,.75,.22);}
    case 8u:{return vec3f(.4,.3,.25);}
    case 13u:{return vec3f(.38,.72,.89);}
    case 22u,23u,24u,25u,26u,27u:{return textureSampleGrad(atlas,linearSampler,uv,1,dx,dy).rgb*1.25;}
    case 28u,31u,43u,45u,48u:{return vec3f(1.,.98,.9);}
    case 29u,47u:{return vec3f(.39,.20,.15);}
    case 30u,46u:{return vec3f(.06,.04,.09);}
    case 32u,42u:{return vec3f(.92,.36,.33);}
    case 33u:{return vec3f(.8,.32,.14);}
    case 56u:{return vec3f(1.,.3,.1)*(.6+.55*textureSampleGrad(atlas,linearSampler,uv,3,dx,dy).r);}
    case 57u:{return vec3f(.86,.91,1.);}
    case 58u:{return vec3f(.89,.62,.29);}
    case 59u:{return vec3f(.6,.35,.2);}
    default:{return textureSampleGrad(atlas,linearSampler,uv,2,dx,dy).rgb*1.45;}
  }
}
fn plant(m:u32, uv:vec2f, p:vec3f)->vec3f {
  let t = uv.y;
  if(m==73u) {return vec3f(1.76,1.64,1.12)*(.82+.25*sin(u.size.z*3.+t*72.));}
  if(m==72u) {return mix(vec3f(.17,.51,.21),vec3f(.98,1.17,.21),.23*uv.x+.39+.38*cos(u.size.z+138.*t));}
  if (m==71u) {
    let v = clamp(t+.18*uv.x+.07*sin(9.*p.x+6.*p.z),0.,1.);
    var c = mix(vec3f(.018,.14,.25),vec3f(.04,.51,.38),smoothstep(.16,.55,v));
    c=mix(c,vec3f(.48,.79,.16),smoothstep(.57,.83,v));
    return mix(c,vec3f(.94,1.07,.42),smoothstep(.84,1.,v));
  }
  let lit = sunlight(p,vec3f(0,1,0));
  if (m==66u) {return mix(vec3f(.7,.77,1.),vec3f(1.43,1.35,1.13),.28+.58*lit+.3*t);}
  if (m==67u || m==69u) {return vec3f(1.3,.57+.33*t,.045)*(.73+.36*lit);}
  if (m==68u) {return vec3f(1.22,.32+.24*t,.48+.26*t);}
  if (m==70u) {
    let b=smoothstep(3.32,3.65,p.y)+.26*t;
    let sunlightTint = mix(vec3f(.09,.5,.26),vec3f(.84,.93,.05),t);
    return mix(vec3f(.026,.106,.22),vec3f(.1,.49,.32),.68*t+.41*uv.x)+sunlightTint*b*(lit*.49+.11);
  }
  let grad = smoothstep(.02,.94,.74*uv.x+.33*t);
  let dark=mix(vec3f(.026,.16,.24),vec3f(.34,.71,.28),grad);
  let light=mix(vec3f(.13,.48,.11),vec3f(1.08,1.1,.24),grad);
  return mix(dark,light,lit*(.46+.54*t));
}
fn stone(p:vec3f)->vec3f {
  let st=vec2f(p.x-p.z*.63,p.y);
  let mottling=fbm(st*19.);
  let grit=noise(st*450.);
  let fleck = fbm(st*vec2f(83.,170.));
  let moss=smoothstep(.59,.72,mottling+.26*(fleck-.5));
  let pale = vec3f(.87,.735,.58)+.2*(fleck-.46)+.087*(grit-.5)+.27*(mottling-.48);
  return mix(pale, vec3f(.45,.57,.25),moss*.66);
}
fn brickwork(p:vec3f)->vec3f {
  let q=vec2f(p.x-p.z*.56,p.y);
  let grain=fbm(q*64.);
  var tile=q*vec2f(3.4,9.2)+vec2f(0.,.82)+.095*(grain-.5);
  tile.x+=.5*floor(tile.y);
  let hue=hash(floor(tile));
  let edge=abs(fract(tile)-.5);
  let joint=smoothstep(.436,.477,max(edge.x*1.02,edge.y));
  let stoneColor=stone(p)*mix(vec3f(.74,.58,.62),vec3f(1.,.86,.79),hue);
  return mix(stoneColor,vec3f(.47,.41,.43)+.17*(grain-.5),joint);
}
@fragment fn meshFS(i: Interpolated) -> @location(0) vec4f {
  let p = i.p;
  let n = normalize(i.normal);
  let view = normalize(u.eye.xyz-p);
  let dist = 1./i.clip.w;
  let m = i.id;
  let dx=dpdx(i.uv);
  let dy=dpdy(i.uv);
  let staged=u.stage>.5;
  if (staged && u.stage<1.5) {
    // Stage 1: untextured clay under a neutral studio key, no post.
    let key=normalize(vec3f(-.42,.60,.72));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.55,.95,1.-abs(dot(n,view)))*(.4+.6*max(n.y,0.));
    return vec4f(vec3f(.86,.855,.84)*(.20+.80*ndl)+vec3f(.11,.115,.13)*max(n.y,0.)+vec3f(.22,.215,.21)*rim,dist);
  }
  var c: vec3f;
  var base=vec3f(0.);
  if (m>=64u) {
    base=plant(m,i.uv,p);
    c=base;
  } else {
    base = pigment(m,i.uv,dx,dy);
    let hero=m>=22u;
    let shade = sunlight(p,n);
    let ndl = dot(n,u.sun.xyz);
    let band = smoothstep(-.04,.09,ndl)*smoothstep(.22,.75,shade);
    let facing=abs(dot(n,view));
    if (hero) {
      let face = smoothstep(3.6,4.25,p.y);
      let fill = .63*smoothstep(-.81,.17,ndl+.22*n.y)+.37*smoothstep(-.32,-.27,ndl+.22*n.y);
      let ambient=base*(vec3f(.46,.49,.68)+vec3f(.3,.28,.19)*fill+.25*face);
      let cool = ambient + vec3f(.048,.057,.116)*(.7+.36*n.y)+vec3f(.047,.08,.14)*max(n.y,0.);
      let warm = base*vec3f(1.21,1.11,.97) + vec3f(.096,.047,.008);
      c = mix(cool,warm,band);
      c += vec3f(.71,.56,.32)*smoothstep(.56,.93,1.-facing)*shade*smoothstep(-.16,.22,ndl);
      c += vec3f(.12,.23,.39)*smoothstep(.72,.98,1.-facing)*max(n.x,0.)*(1.-band);
      let bounce = max(0.,dot(n,vec3f(-.62,.05,.78)));
      c += base*vec3f(.33,.24,.11)*bounce*(1.-band);
      c *= .92+.08*smoothstep(-.35,-.28,n.y);
      c += vec3f(.9,.69,.34)*smoothstep(.59,.83,1.-facing)*smoothstep(.14,.37,ndl)*shade;
      if (m==48u) {c=vec3f(1.6);}
      if (m==29u || m==30u || m==46u || m==47u) {c*=.68;}
      if (m==56u) {c*=vec3f(1.18,1.09,1.01);}
    } else {
      if (m==0u || m==6u) {
        base=stone(p)*select(vec3f(1.),vec3f(.97,.81,.76),m!=0u);
      }
      if (m==1u || m==3u) {base=brickwork(p);}
      let cool = base*vec3f(.49,.56,.74) + vec3f(.025,.071,.17)*(.83+.32*n.y);
      let warm = base*vec3f(1.18,1.12,.91) + vec3f(.11,.08,.037);
      c = mix(cool,warm,band);
      if(m==6u || m==0u || m==1u || m==3u) {
        let edge=smoothstep(3.35,3.6,p.y);
        c *= .67+.38*edge;
        c += vec3f(.23,.11,.045)*edge*(1.-band);
      }
    }
  }
  if (staged && u.stage<2.5) {
    // Stage 2: illustration palette, lit as plain surfaces under the same key.
    let key=normalize(vec3f(-.42,.60,.72));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.66,.96,1.-abs(dot(n,view)));
    c = base*(vec3f(.40,.41,.45)+vec3f(.62,.60,.55)*ndl) + base*vec3f(.10,.13,.20)*max(n.y,0.) + base*.10*rim;
  }
  let haze = 1.-exp(-max(0.,dist-3.55)*.052);
  let hazed = select(haze,0.,staged && u.stage<3.5);
  c = mix(c,vec3f(.48,.77,1.),hazed);
  if (u.size.w>.5 && (!staged || u.stage>2.5)) {
    let l=dot(c,vec3f(.29,.61,.1));
    let sunlit=smoothstep(.47,1.,l);
    let night=c*vec3f(.73,.57,.78)+vec3f(.034,.004,.055);
    let amber=c*vec3f(1.36,.78,.48)+vec3f(.14,.034,.016);
    c=mix(night,amber,sunlit);
    if(m>=22u && m<64u) {
      let rim=pow(1.-abs(dot(view,n)),3.)*smoothstep(-.2,.55,dot(n,vec3f(-.87,.49,0.)));
      c+=vec3f(1.21,.58,.27)*rim;
    }
  }
  return vec4f(c,select(dist,-dist,m>=22u && m<64u));
}
@vertex fn fullVS(@builtin(vertex_index) v:u32) -> @builtin(position) vec4f {
  return vec4f(f32((v<<1u)&2u)*2.-1.,f32(v&2u)*2.-1.,1.,1.);
}
fn ray(pixel:vec2f) -> vec3f {
  let ndc = (pixel/u.size.xy-.5)*vec2f(2.,-2.);
  let q = u.inverse*vec4f(ndc,1.,1.);
  return normalize(q.xyz/q.w-u.eye.xyz);
}
const SUNSET=vec2f(-.351,.195);
@fragment fn skyFS(@builtin(position) screen:vec4f) -> @location(0) vec4f {
  let r = ray(screen.xy);
  if (u.stage>.5 && u.stage<2.5) {
    let g=smoothstep(-.5,.8,r.y);
    return vec4f(mix(vec3f(.92,.92,.92),vec3f(.43,.46,.51),g),64.);
  }
  let q = vec2f(atan2(r.x,-r.z),asin(r.y));
  let x = q.x;
  let y = q.y;
  var c = mix(vec3f(.88,1.,1.),vec3f(.08,.73,1.),smoothstep(-.04,.22,y));
  c = mix(c,vec3f(.055,.24,.79),smoothstep(.1,.49,y));
  let cirrus = fbm(vec2f(x*6.,(y+x*.19)*68.+noise(q*5.)*4.));
  c += vec3f(.29,.2,.15)*smoothstep(.52,.92,cirrus)*smoothstep(.1,.36,y);
  let uv = (q+vec2f(1.15+.012*sin(.037*u.size.z),.12))/vec2f(2.,.8);
  let cloud = select(textureSampleLevel(clouds,linearSampler,uv,0.),vec4f(0.),u.stage>.5 && u.stage<3.5)*smoothstep(.0,.065,min(.5-abs(uv.x-.5),.5-abs(uv.y-.5)));
  let dusk=u.size.w>.5;
  let sunPos=SUNSET;
  let sl=length(q-sunPos);
  if(dusk) {
    c=mix(vec3f(1.24,.61,.29),vec3f(.93,.39,.47),smoothstep(.02,.18,y));
    c=mix(c,vec3f(.088,.18,.57),smoothstep(.097,.413,y));
    c=mix(c,vec3f(.028,.034,.18),smoothstep(.37,.68,y));
    c+=vec3f(.55,.19,.12)*smoothstep(.49,.88,cirrus);
    let v=cloud.r/max(cloud.a,.001);
    let cloudShade=mix(vec3f(.255,.196,.51),vec3f(.85,.29,.44),smoothstep(.56,.95,v));
    let gold=mix(cloudShade,vec3f(1.47,.81,.38),smoothstep(.87,.995,v)*exp(-sl*1.35));
    c=mix(c,gold,cloud.a)+vec3f(1.,.6,.16)*.34*exp(-sl*5.);
    c+=vec3f(2.,1.82,1.31)*(1.-smoothstep(.016,.018,sl));
    c+=vec3f(1.,.65,.24)*(.028/max(.012,sl))*exp(-sl*5.);
  } else {
    c = c*(1.-cloud.a) + cloud.rgb;
  }
  let streak = y - atan(.411*cos(x+.03)+.49*sin(x+.03));
  let width = .0006+smoothstep(-.45,.07,x)*.0023;
  let trace = abs(streak+width*.64*(noise(q*270.)-.5));
  c += select(vec3f(.78,.61,.53),vec3f(.81,.45,.26),dusk)*(1.-smoothstep(width*.25,width*1.28,trace))*smoothstep(-.46,-.38,x);
  for (var i=0;i<3;i++) {
    let j = f32(i);
    let h = (.18-.02*j)*fbm(vec2f(x*3.3+3.,32.+j))-.096-j*.044;
    let tint = mix(vec3f(.54,.75,.94),vec3f(.14,.48,.69),j*.5);
    let forest = fbm(q*vec2f(130.,120.)+j*8.);
    let ridge = tint + .04*forest+.034*smoothstep(.55,.61,forest)+.09*smoothstep(.0,.07,h-y);
    let evening=mix(vec3f(.69,.36,.51),vec3f(.23,.18,.42),j*.5)+forest*.04;
    c=mix(c,select(ridge,evening,dusk),smoothstep(-.001,.001,h-y+.012*(forest-.5)));
  }
  return vec4f(c,64.);
}
// Bright pass at quarter resolution. Preserve the warm tint of sunlit edges.
@fragment fn brightFS(@builtin(position) screen:vec4f) -> @location(0) vec4f {
  var sum=vec3f(0.);
  let radius = select(2, 1, u.lowPower > .5);
  let width = f32(2*radius+1);
  for(var i=-radius;i<=radius;i++) {
    for(var j=-radius;j<=radius;j++) {
      let st=(screen.xy*4.+vec2f(f32(i),f32(j))*(5.2/f32(radius)))/u.size.xy;
      let c=textureSampleLevel(scene,linearSampler,st,0.).rgb;
      sum+=c*smoothstep(.62,1.1,dot(c,vec3f(.34,.56,.1)));
    }
  }
  return vec4f(sum/(width*width),1.);
}
@group(0) @binding(7) var bloom:texture_2d<f32>;
fn glow(uv:vec2f)->vec3f {
  var sum=vec3f(0.);
  let taps = select(16, 6, u.lowPower > .5);
  for(var k=0;k<taps;k++) {
    let angle=f32(k)*2.4;
    let d=vec2f(cos(angle),sin(angle))*(f32(k)+.3)*u.size.y*(.0416/f32(taps));
    sum+=textureSampleLevel(bloom,linearSampler,uv+d/u.size.xy,0.).rgb;
  }
  return sum/f32(taps);
}
fn depth(px:vec2f)->f32 {
  return abs(textureLoad(scene,clamp(vec2i(px),vec2i(0),vec2i(u.size.xy)-1),0).w);
}
@fragment fn postFS(@builtin(position) screen:vec4f) -> @location(0) vec4f {
  let px = screen.xy;
  let uv = px/u.size.xy;
  let current = textureLoad(scene,vec2i(px),0);
  var c=current.rgb;
  let finished = u.stage<.5 || u.stage>4.5;
  if (!finished && u.stage<2.5) {return vec4f(c,1.);}
  let z=abs(current.w);
  let hero=current.w<0.;
  let scale = max(1.,u.size.y/750.);
  // Narrow colored ink line on characters; wider, softer contact darkening.
  if (finished && z<8.) {
    var ink=0.;
    var occ=0.;
    let taps = select(12, 6, u.lowPower > .5);
    for(var k=0;k<taps;k++) {
      let a=f32(k)*2.4;
      let side=vec2f(cos(a),sin(a));
      let r=(1.+f32(k)*(9.6/f32(taps)))*scale;
      let delta=z-depth(px+side*r);
      occ+=smoothstep(.005,.04,delta)*(1.-smoothstep(.08,.32,delta));
      if (hero && k<6) {
        let dz=depth(px+side*scale)-z;
        ink+=smoothstep(.018,.07,dz);
      }
    }
    c*=1.-.55*occ/f32(taps);
    if (hero) {
      let level=smoothstep(.46,.98,max(c.g,c.r));
      c=mix(c,vec3f(.06,.04,.12),clamp(ink*.21,0.,.78)*(1.-.82*level));
    }
  }
  let b=select(vec3f(0.),glow(uv),finished);
  let aspect=u.size.x/u.size.y;
  let dusk=u.size.w>.5;
  c += select(vec3f(0.),b,finished)*select(vec3f(.195,.156,.125),vec3f(.41,.21,.135),dusk)*(1.-.75*min(c,vec3f(1.)));
  let vignette=1.-.32*dot(uv-.5,uv-.5);
  c*=select(1.,vignette,finished);
  if (finished && dusk) {
    let r=ray(px);
    let p=vec2f(atan2(r.x,-r.z),asin(r.y))-SUNSET;
    let glint=exp(-abs(p.x)*10.-abs(p.y)*370.);
    let a=atan2(p.y,p.x);
    let shafts=smoothstep(.43,.82,noise(vec2f(19.*a,.3)))*.115;
    c+=vec3f(1.,.47,.21)*((.39+shafts)*exp(-length(p)*6.6)+.62*glint);
    // Two faint internal reflections along the optical axis.
    let axis=uv-.5;
    let offset=p-axis*vec2f(aspect,-1.)*.59;
    let ghost=length(p-1.89*offset);
    c+=vec3f(.09,.071,.145)*(1.-smoothstep(.016,.02,ghost))*exp(-length(offset)*3.);
    c+=vec3f(.056,.075,.045)*(1.-smoothstep(.003,.006,length(p-2.65*offset)));
  } else if (finished) {
    let fromSun = (uv-.5)*vec2f(aspect,1.)+vec2f(max(.82,.56*aspect),.58);
    let falloff = exp(-dot(fromSun,fromSun)*1.97);
    let angle = atan2(fromSun.y,fromSun.x);
    let shafts = .13*noise(vec2f(30.*angle,.9))+.065*noise(vec2f(97.*angle,.6));
    c+=vec3f(1.,.89,.74)*falloff*(.17+shafts)*(1.-.61*min(c,vec3f(1.)));
  }
  c=mix(c,vec3f(dot(c,vec3f(.24,.66,.1))),select(0.,-.062,finished));
  // Gentle highlight shoulder prevents the cloud faces clipping to a white patch.
  let x=max(vec3f(0.),c-.88);
  c=min(vec3f(.88),c)+.12*(1.-exp(-x*8.3))*select(0.,1.,finished);
  return vec4f(c+select(0.,.014,finished)*(hash(px)-.5),1.);
}
