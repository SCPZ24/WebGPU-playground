@group(0) @binding(1) var clouds: texture_2d_array<f32>;
@group(0) @binding(2) var repeat: sampler;
@group(0) @binding(3) var wind: texture_3d<f32>;

@group(0) @binding(4) var floorMap: texture_2d_array<f32>;

fn noise(q: vec2f) -> f32 {return textureSampleLevel(wind,repeat,vec3f(q,.5)/128.,0.).x-.5;}
fn cirrus(p: vec2f) -> f32 {
  let angle=(p.x+.785398)*4.;
  var q=vec2f(p.x-.003*g.time,p.y-.034*sin(3.*p.x)+.027*(1.+cos(angle)))*vec2f(6.,47.);
  q.y+=noise(q*.34)*.53;
  let d=noise(q)+.56*noise(q*2.2)+.28*noise(q*4.4)+.18*noise(q*9.1)+.1*noise(q*18.);
  return smoothstep(.08,.61,d);
}
// The same lobes keep their shape across the switch. Let the sunlit tops
// go warm white but hold onto the cool, saturated shadows between them.
fn noonCloud(q:vec3f, y:f32, r:f32) -> vec3f {
  let far=1.-smoothstep(.045,.68,q.b);
  let l=q.r-.217*smoothstep(.045,.353,-y);
  let dark=mix(vec3f(.105,.265,.576),vec3f(.293,.506,.817),far);
  var c=mix(dark,vec3f(.394,.613,.895),smoothstep(-.085,.443,l));
  c=mix(c,vec3f(.686,.816,.979),smoothstep(.35,.705,l));
  c=mix(c,vec3f(1.001,1.013,1.028),smoothstep(.63,.887,l));
  c+=vec3f(.169,.136,.094)*smoothstep(.883,1.,l);
  c+=vec3f(.048,.069,.085)*far*exp(-abs(y+.05)*9.);
  return c+vec3f(.084,.08,.048)*exp(-r*4.)*q.g;
}
fn cloudColor(q: vec3f, y:f32, r:f32) -> vec3f {
  if (g.noon>0.) {return noonCloud(q,y,r);}
  let l=q.r-.258*smoothstep(.057,.34,-y);
  let far=1.-smoothstep(.04,.68,q.b);
  let proximity=exp(-r*4.);
  let lo=mix(vec3f(.073,.115,.39),vec3f(.37,.365,.69),far);
  var c=mix(lo,vec3f(.44,.41,.735),smoothstep(-.285,.424,l));
  c=mix(c,vec3f(.83,.475,.605),smoothstep(.33,.69,l));
  c=mix(c,vec3f(1.046,.676,.46),smoothstep(.63,.84,l));
  c=mix(c,vec3f(1.15,.985,.76),smoothstep(.8,.96,l));
  c+=vec3f(.6,.229,.03)*proximity*(.5+q.g*.63);
  c+=vec3f(.19,.092,.025)*far*far*exp(-abs(y+.05)*9.);
  return c*mix(vec3f(1.),vec3f(.6,.76,.98),smoothstep(.154,.36,-y)*(1.-l*.65));
}
fn bank(u: vec2f) -> vec4f {
  // Overlap the ends rather than mirroring the cloud silhouette.
  let x=fract((u.x-.1)*1.25)*.8+.1;
  let layer=i32(g.noon);
  let t=textureSampleLevel(clouds,repeat,vec2f(x,u.y),layer,0.);
  let left=textureSampleLevel(clouds,repeat,vec2f(clamp(x-.8,.001,.999),u.y),layer,0.);
  let right=textureSampleLevel(clouds,repeat,vec2f(clamp(x+.8,.001,.999),u.y),layer,0.);
  let a=mix(t,right,.5*(1.-smoothstep(.1,.197,x)));
  let b=mix(a,left,.5*smoothstep(.803,.9,x));
  return b*(1.+.98*(1.-b.a));
}
fn hash(p:vec2f) -> f32 {
  var a=fract(p.xyx*vec3f(.1031,.103,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
fn stars(p:vec2f,scale:f32) -> vec3f {
  let q=p*scale;
  let id=floor(q);
  let h=hash(id);
  let t=fract(q)-.18-.64*vec2f(hash(id+13.),hash(id-51.4));
  let d=length(t)/scale;
  let w=(.51+.49*h)*(.83+.17*cos(g.time*(.5+2.*h)+h*67.));
  var b=smoothstep(.64,1.,h)*exp(-d*2260.)*1.47;
  if (h>.979 && scale<60.) {
    b+=.4*exp(-d*380.)+1.18*exp(-min(abs(t.x),abs(t.y))*96.-d*310.);
  }
  return mix(vec3f(.39,.83,1.5),vec3f(1.2,.87,.54),hash(id+2.))*b*w;
}
// The dust and ion tails diverge with distance. Work in angular space so
// that the streaks don't rotate with the screen or stretch on wide displays.
fn meteor(p:vec2f) -> vec3f {
  let offset=sin(g.time*.037)*.016;
  let a=p-vec2f(.23-offset,.173-offset*.505)+g.portrait*vec2f(.125,-.155);
  let t=a.x;
  let y=a.y-.504*t+.32*t*t;
  let r=length(a);
  let core=vec3f(.52,.91,1.5);
  let rose=vec3f(1.,.16,.48);
  let tail=max(0.,t);
  var c=core*(1.87*exp(-r*434.)+.42*exp(-r*76.));
  c+=vec3f(.88,1.,1.3)*exp(-min(abs(a.x),abs(a.y))*2160.-r*124.);
  if (t>0. && t<.61 && abs(y)<.1) {
    let w=.00073+.016*t;
    let j=noise(vec2f(t*97.,y*1183.+g.time*.32));
    let glow=exp(-abs(y)/(w*5.));
    var ice=core*(1.45*exp(-abs(y)/w)+glow*(.39+.23*j));
    let pink=y+.002+.076*t+.0007*j;
    ice+=rose*(.84*exp(-abs(pink)/(.00062+t*.008))+.39*exp(-abs(pink)/(.003+t*.034)));
    ice+=vec3f(.22,.49,.85)*exp(-abs(y-.058*t-.003)/.00039);
    ice+=vec3f(.96,.53,.92)*exp(-abs(y+.024*t+.001)/.00048);
    c+=ice*(1.-smoothstep(.03,.56,t));
    c+=stars(vec2f(t,y)*1.3,170.)*glow*(1.-smoothstep(.1,.5,tail));
  }
  let chip=a-vec2f(.023,-.012);
  c+=rose*(1.5*exp(-length(chip)*540.)+smoothstep(0.,.002,chip.x)*exp(-abs(chip.y-chip.x*.31)*1770.-abs(chip.x)*17.));
  return c;
}
fn atmosphere(p:vec2f,r:f32,glow:f32) -> vec3f {
  let x=p.x;
  let y=p.y;
  let wisps=mix(cirrus(p),cirrus(p-vec2f(6.283185,0.)),smoothstep(2.65,3.14,x));
  if (g.noon>0.) {
    var c=mix(vec3f(.77,.928,1.058),vec3f(.046,.646,.969),smoothstep(-.102,.102,y));
    c=mix(c,vec3f(.022,.309,.797),smoothstep(.053,.276,y));
    c=mix(c,vec3f(.038,.255,.74),smoothstep(.224,.51,y));
    let haze=wisps*smoothstep(-.035,.083,y)*(1.-smoothstep(.15,.294+.119*g.portrait,y));
    return mix(c,vec3f(.924,1.,1.11),haze*.53)+vec3f(.21,.155,.074)*glow;
  }
  var c=mix(vec3f(.93,.44,.37),vec3f(1.,.582,.347),smoothstep(-.08,.014,y));
  c=mix(c,vec3f(.24,.7,.955),smoothstep(.005,.098,y));
  c=mix(c,vec3f(.025,.258,.68),smoothstep(.066,.195,y));
  c=mix(c,vec3f(.012,.024,.21),smoothstep(.146,.293,y));
  c+=vec3f(.24,.15,.092)*glow;
  c=mix(c,vec3f(.472,.354,.68),smoothstep(.38,1.6,r)*(1.-smoothstep(-.09,.094,y))*.78);
  if (y>.067 && (g.stage<.5 || g.stage>3.5)) {
    let twinkle=stars(p,31.)+stars(p,89.)*.61;
    c+=twinkle*smoothstep(.068,.235,y)+meteor(p);
  }
  let haze=wisps*smoothstep(-.05,.04,y)*(1.-smoothstep(.11,.25,y));
  return mix(c,vec3f(1.2,.67,.57),haze*.68);
}
@fragment fn sky(f: Screen) -> @location(0) vec4f {
  if (g.original>0.) {return vec4f(.48,.52,.59,20);}
  let d=normalize(f.ray);
  if (g.stage>.5 && g.stage<2.5) {
    return vec4f(mix(vec3f(.92,.92,.92),vec3f(.43,.46,.51),smoothstep(-.45,.55,d.y)),20.);
  }
  let r=distance(g.sun,d);
  let y=asin(d.y);
  let theta=g.yaw-atan2(-d.x,-d.z);
  let x=atan2(sin(theta),cos(theta));
  let glow=exp(-r*4.5);
  let noon=g.noon>0.;
  var c=atmosphere(vec2f(x,y),r,glow);
  let uv=vec2f(x/1.5707963+.5-.012*sin(g.time*.043),clamp(y+.62,.002,.998));
  // Successively smaller banks fill the valley at the horizon.
  let air=select(mix(vec3f(.626,.483,.744),vec3f(1.,.616,.47),exp(-r*1.45)),vec3f(.744,.906,1.03),noon);
  c=mix(c,air,.76*smoothstep(.04,.1,-y));
  if (g.stage<.5 || g.stage>3.5) {
    for (var i=0; i<2; i++) {
      let k=select(3.,7.4,i==0);
      let farUV=vec2f(uv.x*k+.212,clamp((y+.053)*k+.64,.003,.998));
      let b=bank(farUV);
      let shade=select(vec3f(.46,.4,.7),vec3f(.48,.684,.9),noon);
      let white=select(vec3f(1.09,.735,.56),vec3f(1.157,1.158,1.144),noon);
      let tint=mix(shade,white,smoothstep(.18,.93,b.r));
      let fog=exp(-abs(y+.056)*13.);
      let color=mix(tint,air,.47+.4*fog)+select(vec3f(.48,.212,.103),vec3f(.16,.133,.055),noon)*glow;
      c=mix(c,color,b.a*smoothstep(.027,.07,-y));
    }
    let q=bank(uv);
    let tint=cloudColor(q.rgb/max(.001,q.a),y,r);
    let mist=.29*exp(-abs(y+.075)*14.)*(1.-smoothstep(.06,.33,q.b));
    c=mix(c,mix(tint,air,mist),q.a);
    if (y < -.235) {
      // Below the horizon transition from cylindrical to a downward projection.
      let s=vec2f(sin(g.yaw),cos(g.yaw));
      let top=vec2f(dot(d.xz,s),dot(d.xz,vec2f(s.y,-s.x)));
      let low=textureSampleLevel(floorMap,repeat,.5+top*.116/max(-d.y,.236),i32(g.noon),0.);
      let deck=cloudColor(low.rgb,-.31,r);
      let base=select(deck*vec3f(.75,.84,.96)+vec3f(.024,.04,.125),deck+vec3f(.063,.074,.081),noon);
      let valley=1.-smoothstep(.04,.33,q.r);
      c=mix(c,base,smoothstep(.235,.46,-y+valley*.061));
    }
  }
  if (noon) {
    c+=vec3f(.935,.933,1.)*(.345*exp(-13.*r)+.743*exp(-54.*r));
    c+=vec3f(1.64,1.61,1.45)*(1.-smoothstep(.014,.015,r));
  } else {
    c+=vec3f(1.,.56,.212)*(.254*exp(-11.*r)+.56*exp(-45.*r))+vec3f(1.6,1.6,1.3)*(1.-smoothstep(.0155,.0165,r));
  }
  return vec4f(c,20);
}
