struct Frame {
  resolution: vec2f, time: f32, aspect: f32,
  look: vec2f, sun: vec2f, stage: f32,
}
@group(0) @binding(0) var<uniform> f: Frame;
@group(0) @binding(1) var repeatS: sampler;
@group(0) @binding(2) var randomTex: texture_2d<f32>;
@group(0) @binding(3) var paintTex: texture_2d<f32>;
@group(0) @binding(4) var fishTex: texture_2d<f32>;

fn noise2(p:vec2f) -> vec2f {
  let q=fract(p);
  return textureSampleLevel(randomTex,repeatS,(floor(p)+q*q*(3.-2.*q)+.5)/256.,0.).rg;
}
fn noise(p:vec2f) -> f32 { return noise2(p).x; }
fn fall(high:f32, low:f32, x:f32) -> f32 { return 1.-smoothstep(low,high,x); }
fn rot(a:f32) -> mat2x2f { return mat2x2f(cos(a),sin(a),-sin(a),cos(a)); }
fn screen(frag:vec2f) -> vec2f { return (frag/f.resolution-.5)*vec2f(f.aspect,-1.); }
fn project(p:vec3f) -> vec4f {
  let q=p.xy+f.look*(1.-p.z);
  return vec4f(q*vec2f(2./f.aspect,2.),p.z-.1,p.z);
}
fn lightField(p:vec2f) -> vec3f {
  let s=f.sun;
  let r=p-s;
  let d=length(r);
  let slope=(r.x-.115)/max(.1,.27-r.y);
  let a=vec2f(slope*9.,f.time*.075);
  let ray=noise2(a);
  let fine=noise2(a*vec2f(4.5,2.));
  let main=exp(-abs(slope+.49)*7.);
  let beam=fall(.13,.01,abs(slope+.65));
  let bands=pow(.52*ray.x+.48*fine.x,3.)+.065*noise(a*vec2f(17.,3.))+.075*smoothstep(.45,.58,ray.y);
  let envelope=exp(-1.42*abs(slope+.4)-d*1.28)*fall(.03,-.18,r.y);
  let radial=exp(-d*2.75/max(.8,min(1.,f.aspect)));
  let filament=exp(-abs(slope+.586)*116.)+.69*exp(-abs(slope+.9)*73.);
  let prism=vec3f(.14,.35,.13)*filament*envelope;
  return vec3f(.49,1.,.91)*(bands*1.44+.31*main+.17*beam)*envelope+prism+
         radial*vec3f(.082,.73,.34)+vec3f(.48,.49,.22)*exp(-d*7.);
}
fn ocean(p:vec2f) -> vec3f {
  let y=smoothstep(-.57,.52,p.y+.08*sin(p.x*5.));
  let field=noise(p*4.+vec2f(f.time*.03,0.))*.08;
  let water=mix(vec3f(.036,.051,.21),vec3f(.003,.475,.87),y+field)+vec3f(0.,.018,.113)*sin(y*3.14);
  return water + lightField(p);
}

@vertex fn full(@builtin(vertex_index) index:u32) -> @builtin(position) vec4f {
  let xy=vec2f(f32((index<<1u)&2u),f32(index&2u));
  return vec4f(xy*2.-1.,0.,1.);
}

// The underside of the waves is a projected, warped field with a narrow
// pearly edge separating total internal reflection from transmitted light.
fn surface(p:vec2f, base:vec3f) -> vec3f {
  let t=f.time*.13;
  let height=p.y+f.look.y*.44;
  let h=max(.08,height+.075);
  let v=vec2f((p.x-f.sun.x)*3.9,6.3)/h;
  let w=v+noise2(v*.84+t)*.83+noise2(v*3.-t)*.22+noise2(v*7.+t)*.06;
  let wave=noise2(w+vec2f(t,0.));
  let foam=noise2(w*3.6-t);
  let grit=noise2(w*11.+t);
  let u=wave.x*.52+foam.x*.23+noise(w*1.91+t)*.16+grit.x*.09;
  let m=u+noise(w*19.)*.032;
  let r=length((p-f.sun)*vec2f(.76,1.));
  let light=exp(-4.5*r/max(.52,min(1.,f.aspect)));
  let b=m+.17*light;
  let crest=smoothstep(.555,.576,b);
  let streak=smoothstep(.538,.552,b)-smoothstep(.556,.576,b);
  let under=base*vec3f(.53,.72,.91)*(.54+.53*wave.y+.31*foam.y);
  var water=mix(under,base*vec3f(.71,1.1,1.12),crest);
  water+=vec3f(.17,.57,.63)*(.23+.8*light)*(streak+smoothstep(.65,.69,b));
  let shine=smoothstep(.708,.734,b+.09*(grit.y-.5));
  water+=vec3f(.74,1.,.94)*shine*(.22+light);
  let spec=smoothstep(.64,.68,m+.05*light)*smoothstep(.51,.6,grit.y);
  water+=vec3f(1.2,1.,.82)*spec*(.36+2.2*light);
  let glare=length((p-f.sun)*vec2f(.9,1.))/max(.65,min(1.,f.aspect));
  water+=vec3f(1.26,.86,.4)*exp(-glare*14.)+vec3f(1.5,1.1,.31)*exp(-glare*46.);
  return mix(base,water,smoothstep(.067,.37,height+.17*(u-.5)));
}
@fragment fn sky(@builtin(position) pos:vec4f) -> @location(0) vec4f {
  let p=screen(pos.xy);
  if(f.stage>.5 && f.stage<2.5) {
    return vec4f(mix(vec3f(.92,.92,.92),vec3f(.43,.46,.51),smoothstep(-.48,.48,p.y)),1.);
  }
  var c=ocean(p);
  let plane=p+vec2f(0.,f.look.y*.44);
  if((f.stage<.5 || f.stage>3.5) && plane.y>-.02) { c=surface(p,c); }
  return vec4f(c,1.);
}

struct Vertex {
  @location(0) point:vec3f, @location(1) n:vec3f,
  @location(2) extra:vec4f, @location(3) place:vec4f, @location(4) shape:vec4f,
}
struct Vary {
  @builtin(position) pos:vec4f,
  @location(0) local:vec3f, @location(1) n:vec3f,
  @location(2) extra:vec4f, @location(3) depth:f32,
}
@vertex fn model(v:Vertex) -> Vary {
  let id=i32(v.extra.w);
  let a=v.place;
  let t=f.time;
  var center=vec3f(a.x*f.aspect,a.y,a.z);
  var size=v.shape.xyz;
  var angle=a.w;
  var q=v.point;
  var n=v.n;
  if(id<7) {
    let bend=fall(.08,-.32,q.x);
    let phase=t*2.65+q.x*13.;
    q.z+=.052*bend*sin(phase);
    q.y+=.008*bend*sin(phase*.85);
    // Keep pectoral fins outside the flank and pin their leading edges.
    if(id==5) {
      let flap=fall(.079,-.012,q.x);
      q.z+=sign(q.z)*(.015+.009*sin(t*3.2))*flap;
      q.y+=.009*cos(t*3.2)*flap;
    }
    let turn=rot(-.33+.095*sin(t*1.6));
    q=vec3f((turn*q.xz).x,q.y,(turn*q.xz).y);
    n=vec3f((turn*n.xz).x,n.y,(turn*n.xz).y);
    angle+=.038*sin(t*1.1);
    center+=vec3f(.017*sin(t*.54),.014*sin(t*.83),.02*sin(t*.61));
    let fit=min(1.,f.aspect*.965);
    center.x=mix(-.042*f.aspect,center.x,smoothstep(.64,1.2,f.aspect));
    size*=fit;
  } else if(id==20) {
    let phase=v.shape.w;
    size*=min(1.,.42+f.aspect*.5);
    q.z+=sin(t*5.+phase+q.x*6.)*.18*fall(.1,-.5,q.x);
    center.x+=.045*sin(t*.44+phase*.1);
    center.y+=.014*sin(t*.6+phase);
    angle+=.07*cos(t+phase);
  } else {
    size.x*=f.aspect/1.55;
  }
  let local=q*size;
  let off=vec3f(rot(angle)*local.xy,local.z);
  let world=vec3f((center.xy+off.xy)*center.z,center.z*(1.+off.z));
  n.x*=sign(size.x);
  return Vary(project(world),v.point,vec3f(rot(angle)*n.xy,n.z),v.extra,world.z);
}

fn reef(v:Vary, n:vec3f, p:vec2f) -> vec3f {
  let q=v.local.xy+v.local.z*vec2f(.2,.32);
  let brush=textureSampleLevel(paintTex,repeatS,q*vec2f(1.,2.),0.).rgb;
  let a=noise(q*vec2f(19.,43.))-.5;
  let b=noise(q*vec2f(87.,147.))-.5;
  let nl=dot(n,normalize(vec3f(.34,.9,-.16)))+.21*a+.18*b;
  let ao=v.extra.z;
  let shadow=vec3f(.018,.04,.154)+vec3f(.07,.09,.14)*(.5+.5*nl)*ao;
  let diffuse=vec3f(.055,.225,.36)+brush*vec3f(.1,.15,.1);
  let shine=smoothstep(.62,.69,nl)*(.35+.5*noise(q*13.));
  var c=mix(shadow,diffuse,smoothstep(.17,.21,nl)*ao);
  c+=vec3f(.12,.54,.44)*shine*ao;
  if(f.stage<.5 || f.stage>3.5) {
    let pool=q*vec2f(8.,20.)+v.local.z*4.;
    let lines=noise2(pool+noise2(pool*.84+f.time*.14)+f.time*.065);
    let lace=fall(.085,.008,abs(lines.x-.47))*smoothstep(.36,.68,lines.y);
    c+=vec3f(.24,.77,.67)*lace*smoothstep(.27,.62,nl)*ao;
  }
  c*=.84+.28*a+.24*b;
  return mix(c,ocean(p),smoothstep(1.,7.3,v.depth)*.87)+lightField(p)*.13;
}

// Staggered rows bend along the lateral line. Only a few scales catch
// the light at a time; the pigment stays attached to the bind pose.
fn scales(q:vec2f, nl:f32, sun:f32) -> vec3f {
  var st=(q+vec2f(.0015*sin(q.y*180.),-.012*cos(q.x*18.+1.6)+.005*sin(q.x*36.)))*vec2f(90.,121.);
  st.x+=.5*floor(st.y);
  let cell=floor(st);
  let spot=noise2(cell*7.);
  let uv=fract(st)-.5;
  let d=length((uv+vec2f(-.12,.0))*vec2f(.8,1.));
  let arc=fall(.17,.035,abs(d-.43))*smoothstep(-.3,.17,uv.x);
  let speck=fall(.38,.18,length((uv-vec2f(.12,.13))*vec2f(.9,1.4)));
  let lit=smoothstep(.42,.95,spot.y+.24*nl);
  let flash=smoothstep(.89,.98,spot.x+.055*sin(f.time*2.+spot.y*20.+q.x*44.));
  var paint=vec3f(.13,.085,.06)*(spot.y-.55)-vec3f(.098,.061,.032)*arc;
  paint+=vec3f(.42,.25,.08)*arc*lit*sun;
  paint+=mix(vec3f(.84,.58,.28),vec3f(.35,.77,1.),step(.67,spot.y))*speck*flash*(.57+lit);
  return paint*fall(.122,.061,q.x)*smoothstep(-.07,-.03,q.y);
}

fn fin(h:vec2f, id:i32, mask:f32, cloud:f32) -> vec4f {
  var stripe=h.x*640.+h.y*400.;
  if(id==0 || id==6) { stripe=h.x*670.-h.y*406.; }
  if(id==4) { stripe=atan2(h.y-.012,-h.x-.106)*122.+18.*h.x; }
  if(id==5) { stripe=atan2(h.y+.032,-h.x+.084)*78.+18.*h.x; }
  stripe+=cloud*1.1;
  let ray=sin(stripe)*.5+.5;
  let vein=smoothstep(.71,1.,ray)*(.45+.68*cloud);
  let edge=smoothstep(.88,.99,mask);
  let red=vec3f(.64,.095,.095)+cloud*vec3f(.23,.07,.03);
  var c=mix(red,vec3f(1.18,.59,.11),smoothstep(.04,.79,mask+.16*ray));
  c+=vec3f(.33,.29,.12)*vein*(.3+mask);
  c+=vec3f(.54,.47,.33)*edge+vec3f(.42,.29,.12)*smoothstep(.62,.82,cloud);
  if(id==2) { c+=vec3f(.26,.25,.075); }
  if(id==5) { c*=vec3f(.89,.72,.81); }
  return vec4f(c,.78-.25*mask+.15*vein);
}

fn wrasse(v:Vary, n:vec3f, id:i32) -> vec4f {
  let uv=v.extra.xy;
  let tex=textureSampleLevel(fishTex,repeatS,uv,0.).rgb;
  let q=v.local;
  let h=q.xy;
  let nl=dot(n,normalize(vec3f(.41,.9,-.17)));
  let edge=1.-abs(n.z);
  let brush=textureSampleLevel(paintTex,repeatS,h*vec2f(2.,3.),0.).rgb;
  let cloud=noise(h*22.)*.6+noise(h*65.)*.25+brush.r*.15;
  if(id!=1 && id!=3) { return fin(h,id,v.extra.z,cloud); }
  let band=smoothstep(.035,.093,nl+.42*(cloud-.5));
  let golden=smoothstep(.28,.81,tex.r*.57+nl*.37+cloud*.33);
  let gold=mix(vec3f(.91,.215,.065),vec3f(1.19,.69,.123),golden);
  var c=mix(vec3f(.565,.09,.19)+.2*tex,gold,.1+.38*band+.52*smoothstep(-.34,.28,nl));
  c+=tex*.071+vec3f(.24,.18,.08)*(cloud-.52);
  c+=vec3f(.54,.51,.36)*smoothstep(.57,.66,nl+.22*(cloud-.5))*(.33+.8*brush.g);
  let belly=smoothstep(.028,.069,-q.y+(cloud-.5)*.037);
  c=mix(c,vec3f(.94,.67,.65)+n.y*.16,belly);
  c=mix(c,vec3f(.43,.28,.47),smoothstep(.35,.95,edge)*fall(-.2,-.65,nl));
  c+=scales(h,nl,band);
  if(f.stage<.5 || f.stage>3.5) {
    let water=noise2(h*vec2f(21.,34.)+noise2(h*15.+f.time*.16)+f.time*.115);
    let caustic=fall(.088,.02,abs(water.x-.56))*smoothstep(.34,.66,water.y);
    c+=caustic*band*vec3f(.36,.29,.166);
  }
  let mottles=noise(h*vec2f(140.,200.));
  c+=vec3f(1.,.84,.31)*smoothstep(.46,.87,edge)*smoothstep(-.2,.6,nl);
  c+=vec3f(.7,.61,.36)*smoothstep(.74,.82,mottles)*smoothstep(.24,.65,nl);
  c-=vec3f(.25,.18,.068)*smoothstep(.72,.91,edge)*fall(.16,-.1,nl);
  let eye=(h-vec2f(.18155,.0084))/.0116;
  let d=length(eye);
  if(id==3) {
    c=mix(vec3f(.28,.111,.087),vec3f(1.22,.68,.096),smoothstep(.67,.82,d));
    c+=tex*.16;
    c=mix(vec3f(.045,.025,.085)+vec3f(.14,.14,.25)*smoothstep(.0,.65,eye.y),c,smoothstep(.56,.68,d));
    c*=1.-.63*smoothstep(.88,.98,d);
    c+=vec3f(1.94,2.,2.)*fall(.29,.17,length(eye-vec2f(.17,.34)));
    c+=vec3f(.57,.76,.96)*fall(.16,.04,length(eye+vec2f(.35,.27)));
  } else {
    c*=.82+.18*smoothstep(1.,1.45,d);
    c+=vec3f(.72,.52,.19)*fall(.22,.05,abs(d-1.27))*smoothstep(.03,.58,eye.y);
  }
  return vec4f(c,1.);
}
@fragment fn shade(v:Vary) -> @location(0) vec4f {
  let p=screen(v.pos.xy);
  let id=i32(round(v.extra.w));
  let n=normalize(v.n);
  if(f.stage>.5 && f.stage<2.5) {
    let thinFin=id<7 && id!=1 && id!=3;
    let nf=select(n,vec3f(n.x,n.y,-abs(n.z)),thinFin);
    let key=normalize(vec3f(.42,.62,-.66));
    let ndl=max(dot(nf,key),0.);
    let rim=smoothstep(.55,.95,1.-abs(nf.z))*(.4+.6*max(nf.y,0.));
    if(f.stage<1.5) {
      var clay=vec3f(.86,.855,.84)*(.22+.78*ndl)+vec3f(.10,.105,.12)*max(nf.y,0.)+vec3f(.20,.195,.19)*rim;
      if(id>=11) { clay=mix(clay,vec3f(.68,.70,.73),smoothstep(1.8,7.8,v.depth)*.36); }
      return vec4f(clay,1.);
    }
    var base=vec3f(.5);
    if(id<7) {
      let tex=textureSampleLevel(fishTex,repeatS,v.extra.xy,0.).rgb;
      if(thinFin) {
        base=mix(vec3f(.72,.16,.14),vec3f(1.,.54,.16),smoothstep(.04,.82,v.extra.z));
      } else if(id==3) {
        let d=length((v.local.xy-vec2f(.18155,.0084))/.0116);
        base=mix(vec3f(.08,.05,.12),mix(vec3f(.34,.15,.10),vec3f(1.,.58,.12),smoothstep(.65,.84,d)),smoothstep(.54,.68,d));
      } else {
        base=mix(vec3f(.64,.15,.20)+.22*tex,vec3f(1.,.54,.15),smoothstep(.20,.78,tex.r));
        base=mix(base,vec3f(.90,.67,.65),smoothstep(.028,.069,-v.local.y));
      }
    } else {
      let q=v.local.xy+v.local.z*vec2f(.2,.32);
      let brush=textureSampleLevel(paintTex,repeatS,q*vec2f(1.,2.),0.).rgb;
      base=(vec3f(.18,.32,.44)+brush*vec3f(.13,.17,.13))*(.55+.45*v.extra.z);
    }
    var lit=base*(vec3f(.44,.45,.49)+vec3f(.58,.56,.52)*ndl)+base*vec3f(.08,.10,.16)*max(nf.y,0.)+base*.09*rim;
    if(id>=11) { lit=mix(lit,vec3f(.64,.67,.71),smoothstep(1.8,7.8,v.depth)*.32); }
    return vec4f(lit,1.);
  }
  if(id<7) {return wrasse(v,n,id);}
  if(id==20) {
    let flash=smoothstep(.42,.89,sin(v.depth*53.+f.time*1.9));
    let light=vec3f(.38,.98,1.03)*smoothstep(.36,.57,n.y)*(.34+1.6*flash);
    return vec4f(mix(vec3f(.025,.093,.24)+light,ocean(p),min(.89,v.depth*.14)),1.);
  }
  return vec4f(reef(v,n,p),1.);
}
