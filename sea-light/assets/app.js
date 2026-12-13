(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`struct Frame {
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
`,t=`@group(0) @binding(0) var linear: sampler;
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
`;async function n(){let e=new URL(`./assets/scene.pack.gz`,document.baseURI),t=await fetch(e);if(!t.ok)throw Error(`Scene asset: HTTP ${t.status} (${e.pathname})`);if(!t.body)throw Error(`Scene response has no body`);let n=await t.arrayBuffer(),r=new Uint8Array(n,0,2),i=r[0]===31&&r[1]===139?await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():n,a=new DataView(i).getUint32(0,!0);return{doc:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,a))),bytes:i,bin:4+a}}function r(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function i(e,t,n,r){function i(t,n){let r=e.createBuffer({size:t.byteLength,usage:n,mappedAtCreation:!0});return new Uint8Array(r.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),r.unmap(),r}return{vertices:i(t,GPUBufferUsage.VERTEX),indices:i(n,GPUBufferUsage.INDEX),count:n.length,instances:i(new Float32Array(r.flat()),GPUBufferUsage.VERTEX),copies:r.length}}function a(e,t,n){n.fill(-1);let r=new Uint32Array(e.length/10),i=0;for(let t=0;t<e.length;t+=10){let a=Math.floor((e[t]+.5)*92)+96*(Math.floor((e[t+1]+.5)*140)+144*Math.floor((e[t+2]+.5)*92)),o=n[a];if(o<0)o=n[a]=i,i+=10,e.copyWithin(o,t,t+10),e[o+6]=1;else{let n=1/++e[o+6];for(let r=0;r<6;r++)e[o+r]+=(e[t+r]-e[o+r])*n;e[o+8]+=(e[t+8]-e[o+8])*n}r[t/10]=o/10}let a=new Uint32Array(t.length),o=0;for(let e=0;e<t.length;e+=3){let n=r[t[e]],i=r[t[e+1]],s=r[t[e+2]];n!==i&&n!==s&&i!==s&&(a[o++]=n,a[o++]=i,a[o++]=s)}return{v:e.subarray(0,i),faces:a.subarray(0,o)}}async function o(e){let{doc:t,bytes:o,bin:s}=await n(),c=t;function l(e){let t=c.bufferViews[e];return new Uint8Array(o,s+(t.byteOffset??0),t.byteLength)}function u(e){let t=c.accessors[e],n=l(t.bufferView),r=t.componentType===5126?Float32Array:t.componentType===5125?Uint32Array:Uint16Array;return new r(o,n.byteOffset,n.byteLength/r.BYTES_PER_ELEMENT)}let d=await Promise.all(c.images.map(async t=>{let n=await createImageBitmap(new Blob([l(t.bufferView)],{type:`image/webp`}),{colorSpaceConversion:`none`}),r=e.createTexture({size:[n.width,n.height],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});return e.queue.copyExternalImageToTexture({source:n},{texture:r},[n.width,n.height]),n.close(),r})),f=[],p=[],m=[],h=new Int32Array(1327104),g=[[[-.44,-.22,3.7,-.1,.39,1.03,.43,0],[.38,-.43,5.7,.18,-.4,.88,.32,0]],[[.52,-.38,2.5,.02,-.5,1.02,.42,0],[-.26,-.49,7.3,-.25,.38,.8,.28,0]],[[-.42,-.55,1.6,-.2,.61,.61,.46,0],[.36,-.63,1.38,.04,-.57,.6,.41,0],[.02,-.66,6,0,.87,.81,.47,0]]],_=r(15),v=[];for(let[e,t,n,r,i,a]of[[.29,.01,3,.053,.22,23],[-.24,.18,4.1,.037,-.19,17],[.03,-.28,4.7,.035,.3,32]])for(let o=0;o<a;o++){let a=(_()-.5)*.39,o=r*(.5+_());v.push([e+a,t+a*i+(_()+_()-1)*.115,n+_()*.6,i*.5+(_()-.5)*.44,o,o,o,_()*60])}let y=[4,-14.17,0];for(let[t,n]of c.meshes.entries()){let r=n.name.startsWith(`GEO-underwater-rock`),o=n.name===`Cube`;if(!r&&!o&&!n.name.startsWith(`GEO-ballan_wrasse-`))continue;let s=n.primitives[0],l=s.attributes,d=c.accessors[l.POSITION],_=u(l.POSITION),b=u(l.NORMAL),x=u(l.TEXCOORD_0),S=l.COLOR_1===void 0?null:u(l.COLOR_1),C=new Float32Array(d.count*10);for(let e=0;e<d.count;e++){for(let t=0;t<3;t++){let n=2-t,i=_[e*3+n];C[e*10+t]=r?(i-d.min[n])/(d.max[n]-d.min[n])-.5:o?i:i-y[n],C[e*10+3+t]=b[e*3+n]}C[e*10+6]=x[e*2],C[e*10+7]=x[e*2+1],C[e*10+8]=S?S[e*4]/65535:1,C[e*10+9]=t}let w=u(s.indices),T=w instanceof Uint32Array?w:new Uint32Array(w);if(r){let n=a(C,T,h);f.push(i(e,n.v,n.faces,g[t-11]))}else o?p.push(i(e,C,T,v)):(t===1||t===3?f:m).push(i(e,C,T,[[-.075,-.055,1,.23,1.07,1.07,1.07,0]]))}return{opaque:f,schools:p,fins:m,images:d}}function s(e){let t=r(918),n=[],a=[];function o(e,t,r,i,o,s){for(let c=0;c<=e;c++){let l=c/e,[u,d,f,p,m]=s(l),h=n.length/10;for(let e of[-1,1])n.push(u+f*e,d+p*e,t,i,o,m,l,e,r,0);c&&a.push(h-2,h-1,h,h,h-1,h+1)}}function s(e,n,r,i,a,s,c,l,u,d){let f=4+t()*4,p=t()*7;o(18,r,0,u,l,r=>{let o=a+s*r+.092*Math.sin(r*6+p),l=c*Math.sin(Math.PI*r)**.62*(.68+.32*Math.cos(r*f+p))*(.86+t()*.28);return[e+i*r*Math.sin(o),n+i*r*Math.cos(o),l*Math.cos(o),-l*Math.sin(o),d+r*i]})}function c(e,n,r,i,a,c){let l=t()*7,u=.045+t()*.043,d=5+t()*3;function f(t){return e+i*t*(a+u*Math.sin(t*d+l))}o(28,r,0,c*.68,l,e=>[f(e),n+e*i,.005*i*(1.1-e),0,i*e]);let p=15+Math.floor(i*20);for(let e=0;e<p;e++){let o=(e+t()*.7)/p,u=e%2?1:-1,d=i*(.125+t()*.17)*(.85+.24*Math.sin(o*3.14)),m=u*(t()-.76)*1.05,h=a+u*(.62+t()*.73)*(1-.66*o*o);s(f(o),n+i*o,r-t()*.002,d,h,m,d*(.058+t()*.066),l,c*(.4+.87*t()),i*o)}}function l(e,n,r,i,a){let o=t()*6;for(let c=0;c<20;c++){let c=i*(.32+t()*.78);s(e+(t()-.5)*i*.46,n,r-t()*.002,c,(t()-.5)*2.5,(t()-.5)*1.55,c*(.048+t()*.061),o,a*(.32+.92*t()),0)}}function u(e,n,r,i,a){let s=t()*6;function c(e,n,l,u,d){let f=(t()-.5)*1.1,p=a*(.6+t()*.7),m=.0044*i*(d+2),h=r+t()*.013;function g(t){let r=l+f*t;return[e+u*t*Math.sin(r),n+u*t*Math.cos(r)]}if(o(5,h,1,p,s,e=>{let[r,a]=g(e),o=l+f*e,s=m*(1.1-.4*e+.26*t())*(d===0?1.6:1);return[r,a,s*Math.cos(o),-s*Math.sin(o),(a-n)/i+1-d/5]}),d===0){let[e,t]=g(1),n=m*(1.5+Math.abs(Math.sin(t*420)));o(6,h-.001,2,p,s,r=>[e,t+n*(2*r-1),n*Math.sqrt(4*r*(1-r)),0,1])}else for(let e of[-1,1]){let[n,r]=g(.66+.34*t());c(n,r,.72*l+e*(.31+t()*.74)+f*.45,u*(.63+t()*.31),d-1)}}for(let r=-3;r<=3;r++)c(e,n,r*.43,i*(.25+.18*t()),5)}for(let e=0;e<25;e++){let e=t()*.63-.28;l(e,-.31-.15*e,5,.022+t()*.054,.49)}for(let e of[-1,1])for(let n=0;n<9;n++)c((.711+t()*.22)*e,-.48,2.87,.25+t()*(e>0?.255:.45),-e*t()*.22,.56);for(let e=0;e<14;e++)l(-.8+t()*.18,.225+t()*.017,3.05,.016+t()*.062,.75);for(let e=0;e<15;e++)l(.71+t()*.113,-.017+t()*.034,1.96,.02+t()*.079,.89);for(let e=0;e<20;e++){let e=t();l(-.79+e*.39,-.292-e*.118,1.19,.031+t()*.092,.86),l(.46+e*.32,-.438+e*.081,1.04,.046+t()*.072,1)}u(-.52,-.381,1.08,.097,.9),u(-.64,-.333,1.09,.079,-.77),u(.535,-.426,1.01,.171,-.86),u(.611,-.418,1.02,.112,1),u(.448,-.45,.965,.085,.92);for(let e=0;e<5;e++)c(-.85+.15*t(),-.59,.89,.28+.25*t(),.39*t(),.95),c(.845-.106*t(),-.585,.82,.28+.33*t(),-.24*t(),.95);for(let e=0;e<25;e++){let n=e%2?1:-1;l((.24+t()*.53)*n,-.566,.74,t()*.13+.075,.65)}for(let[e,n,r]of[[-.54,-.39,1.02],[.59,-.431,.92],[.45,-.465,.89]])for(let i=0;i<42;i++){let a=.012+.034*t(),s=e+(t()-.5)*.188,c=n+.025*t()-.048*i/42,l=.42*(t()-.5),u=t(),d=6*t();o(19,r-i*6e-4,3,u,d,e=>{let n=a*(.18+.05*t())*Math.sqrt(e*(1-e)*4),r=a*(l*(2*e-1)+.18*Math.sin(e*4+d));return[s+a*(2*e-1),c+r,0,n,0]})}return i(e,new Float32Array(n),new Uint32Array(a),[[0,0,0,0,0,0,0,0]])}var c=`@vertex fn frond(v:Vertex) -> Vary {
  let z=v.point.z;
  let age=v.n.z;
  let phase=v.n.y;
  let sway=age*(.043*sin(f.time*.86+v.point.y*9.+phase)+.026*sin(f.time*.52+phase));
  let wave=vec2f(sway+.04*age*age,.068*age*v.extra.x*sin(phase+f.time+v.point.y*10.));
  let xy=v.point.xy+select(wave,vec2f(0.),v.extra.z>0.);
  let point=z*vec3f(xy.x*f.aspect/1.56,xy.y,1.);
  return Vary(project(point),v.point,v.n,v.extra,z);
}
@fragment fn pigment(v:Vary) -> @location(0) vec4f {
  let p=screen(v.pos.xy);
  let t=v.extra.x;
  let side=v.extra.y;
  let light=v.n.x;
  let phase=v.n.y;
  let age=v.n.z;
  let ink=vec3f(.011,.024,.112);
  let exposure=.42+.58*smoothstep(-.53,-.09,p.y);
  var c=ink;
  if(v.extra.z<.5) {
    let facet=sin(t*7.+phase+age*16.+f.time*.32);
    let midrib=fall(.16,.01,abs(side+.27*facet));
    let facing=step(-.27,side*facet);
    let edge=smoothstep(.82,.96,side*sign(facet));
    let glint=smoothstep(.42,.79,facet)*smoothstep(.37,.72,t);
    let pigment=mix(vec3f(.025,.18,.27),vec3f(.024,.4,.375),light);
    c+=pigment*light*(.26+.34*t+.32*facing+.13*midrib)*exposure;
    c+=vec3f(.23,.71,.55)*(edge+.58*glint)*pow(light,2.)*exposure*(.31+.65*t);
  } else if(v.extra.z>2.5) {
    let rim=smoothstep(.58,.85,side);
    let paint=mix(vec3f(.28,.069,.16),vec3f(.18,.24,.46),light);
    c+=paint*(.54+.32*side+.12*cos(t*17.+phase));
    c+=mix(vec3f(.96,.33,.26),vec3f(.34,.56,.79),light)*rim*(.51+.25*sin(t*4.+phase));
  } else {
    let tone=select(vec3f(.34,.42,1.),vec3f(1.,.23,.29),light>0.);
    let facing=.7+.29*cos(side*2.2);
    c+=tone*abs(light)*facing*(.27+age*.65);
    c+=vec3f(1.,.76,.49)*smoothstep(.81,1.29,age)*t*.8;
    if(v.extra.z>1.5) { c+=vec3f(.26,.18,.095)*t; }
  }
  c=mix(c,ocean(p),smoothstep(.91,6.,v.depth)*.86);
  return vec4f(c,1.);
}
`,l=`// Camera-facing particles. Their orbits are analytic so pausing or resuming
// the film requires no readback and no integration step.
fn random3(seed:f32) -> vec3f {
  var a=fract(seed*vec3f(.1031,.1030,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.xxy+a.yzz)*a.zyx);
}
struct Particle {
  @builtin(position) pos:vec4f,
  @location(0) uv:vec2f,
  @location(1) data:vec4f,
}
@vertex fn mote(@builtin(vertex_index) corner:u32, @builtin(instance_index) index:u32) -> Particle {
  let cornerUV=array<vec2f,6>(vec2f(-1.,-1.),vec2f(1.,-1.),vec2f(-1.,1.),vec2f(-1.,1.),vec2f(1.,-1.),vec2f(1.,1.));
  let uv=cornerUV[corner];
  let id=f32(index);
  let seed=random3(id+1.91);
  let phase=random3(id+123.788);
  let t=f.time;
  var z=.64+seed.z*3.2;
  var x=(seed.x-.5)*1.18*f.aspect;
  var y=fract(seed.y+t*(.008+.019*phase.y))-.5;
  x+=.042*sin(phase.z*19.+t*.57+y*7.)+.014*cos(phase.z*4.+t*.89);
  y+=.007*sin(phase.x*24.+t*.92);
  let flash=sin(phase.z*85.+t*(1.2+phase.x));
  var size=(.0007+.00165*pow(phase.x,4.))*(1.+.21*flash);
  var bright=(.28+.72*phase.y)*(.61+.37*flash);
  var kind=0.;
  if(index<143u) {
    // Loose, irregular columns rising from crevices in the reef.
    let group=index%5u;
    let column=array<f32,5>(-.31,.286,.13,-.405,.434)[group];
    let root=array<f32,5>(-.35,-.39,-.32,-.48,-.49)[group];
    let life=fract(seed.y+.078*t);
    y=mix(root,.57,life)+.026*phase.x;
    let burst=.018*sin(seed.y*47.12);
    x=(column+burst)*f.aspect+(.043+.11*life)*(seed.x-.5)+.02*sin(y*9.+id*.43+t*1.59)-.053*life;
    z=select(1.07+.61*phase.y,.78,group>=3u);
    size=(.0016+.010*pow(phase.z,4.))*(1.+.35*life);
    bright=(.52+.48*phase.y)*smoothstep(.0,.055,life);
    kind=1.;
  } else if(index<195u) {
    z=.65;
    kind=2.;
    size=.004+.016*phase.x;
    bright*=.24;
  } else if(index<232u) {
    kind=3.;
    size=.012+.014*phase.x;
    bright*=smoothstep(.48,.99,flash);
  }
  let stretch=select(1.,.9+.095*sin(id+t*2.4),kind==1.);
  let p=vec2f(x,y)+uv*size*vec2f(1.,stretch);
  let fade=fall(.54,.39,abs(y));
  return Particle(project(z*vec3f(p,1.)),uv,vec4f(kind,bright*fade,phase.x,size));
}
@fragment fn sparkle(v:Particle) -> @location(0) vec4f {
  let uv=v.uv;
  let r=length(uv);
  let kind=v.data.x;
  var alpha=v.data.y;
  var c=mix(vec3f(.38,.85,1.24),vec3f(1.64,1.6,1.02),pow(v.data.z,4.));
  if(kind==1.) {
    let w=clamp(.0009/v.data.w,.07,.42);
    let edge=smoothstep(.84-w,.9,r)*fall(1.,.93-w,r);
    let lobe=fall(.36+w,.07,length(uv-vec2f(.34,.59)));
    let lower=fall(.62,.1,length(uv+vec2f(.21,.72)));
    let light=uv.y*.84+uv.x*.38;
    c=mix(vec3f(.16,.6,1.),vec3f(.62,1.2,1.3),abs(light));
    c+=vec3f(1.43,1.25,.92)*lobe+vec3f(.35,.09,.55)*lower;
    alpha*=min(1.,edge*(.56+.47*abs(light))+.94*lobe+.58*lower+.12*fall(1.,.51,r));
  } else if(kind==2.) {
    alpha*=fall(1.,.45,r);
  } else if(kind==3.) {
    let pick=pow(max(0.,1.-r),3.);
    alpha*=min(1.,pick*(exp(-abs(uv.x)*34.)+exp(-abs(uv.y)*59.))*1.8);
    c=vec3f(2.8,2.53,2.1);
  } else {
    alpha*=fall(1.,.2,r);
  }
  return vec4f(c,alpha);
}
`,u=document.querySelector(`canvas`),d=document.querySelector(`output`);function f(e){console.error(e),d.textContent=String(e)}async function p(){let n=await navigator.gpu?.requestAdapter({powerPreference:`high-performance`});if(!n)throw Error(`需要支持 WebGPU 的浏览器。请使用新版 Chrome 打开 localhost。`);let i=await n.requestDevice(),a=!1;i.addEventListener(`uncapturederror`,e=>{a=!0,f(e.error.message)}),i.lost.then(e=>{a=!0,f(`GPU 连接中断，请刷新。${e.message}`)});let p=u.getContext(`webgpu`),m=navigator.gpu.getPreferredCanvasFormat();p.configure({device:i,format:m,alphaMode:`opaque`});let h=`rgba16float`,g=i.createShaderModule({code:e+c+l,label:`Scene`}),_=i.createShaderModule({code:t,label:`Film`});for(let e of[g,_]){let t=(await e.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(t.length)throw Error(t.map(t=>`${e.label} ${t.lineNum}: ${t.message}`).join(`
`))}let v=new URLSearchParams(location.search),y=Number(v.get(`stage`)??0),b=i.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),x=r(934),S=i.createTexture({size:[256,256],format:`rg8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING});i.queue.writeTexture({texture:S},Uint8Array.from({length:131072},()=>x()*256),{bytesPerRow:512},[256,256]);let C=GPUShaderStage.FRAGMENT,w=i.createBindGroupLayout({entries:[{binding:0,visibility:C|GPUShaderStage.VERTEX,buffer:{}},{binding:1,visibility:C,sampler:{}},...[2,3,4].map(e=>({binding:e,visibility:C,texture:{}}))]}),T=i.createPipelineLayout({bindGroupLayouts:[w]}),E=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x4`}]},{arrayStride:32,stepMode:`instance`,attributes:[{shaderLocation:3,offset:0,format:`float32x4`},{shaderLocation:4,offset:16,format:`float32x4`}]}],D={color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}};function O(e,t,n){return i.createRenderPipeline({layout:T,vertex:{module:g,entryPoint:e,buffers:e===`full`||e===`mote`?[]:E},fragment:{module:g,entryPoint:t,targets:[{format:h,blend:n}]},depthStencil:{format:`depth24plus`,depthCompare:e===`full`?`always`:`less`,depthWriteEnabled:!n&&e!==`full`}})}let k=O(`full`,`sky`),A=O(`model`,`shade`),j=O(`model`,`shade`,D),M=O(`mote`,`sparkle`,D),N=O(`frond`,`pigment`),P=s(i);function F(e,t=h){return i.createRenderPipeline({layout:`auto`,vertex:{module:_,entryPoint:`quad`},fragment:{module:_,entryPoint:e,targets:[{format:t}]}})}let I=F(`extract`),L=F(`reduce`),R=F(`finish`,m),z=i.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`}),B=await o(i);if(a)return;let V=i.createBindGroup({layout:w,entries:[{binding:0,resource:{buffer:b}},{binding:1,resource:i.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,minFilter:`linear`,magFilter:`linear`})},...[S,...B.images].map((e,t)=>({binding:t+2,resource:e.createView()}))]});function H(e,t){let n=GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING,r=i.createTexture({size:[e,t],format:h,usage:n}),a=i.createTexture({size:[e,t],format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT}),o=i.createTexture({size:[e>>1,t>>1],format:h,usage:n,mipLevelCount:6}),s=Array.from({length:6},(e,t)=>o.createView({baseMipLevel:t,mipLevelCount:1})),c=r.createView();function l(e,...t){return i.createBindGroup({layout:e.getBindGroupLayout(0),entries:[z,...t].map((e,t)=>({binding:t,resource:e}))})}return{w:e,h:t,view:c,depth:a.createView(),mips:s,steps:s.map((e,t)=>t?l(L,s[t-1]):l(I,c)),output:l(R,c,o.createView(),{buffer:b}),destroy:()=>{r.destroy(),a.destroy(),o.destroy()}}}let U,W=0,G=0,K=v.has(`freeze`)||matchMedia(`(prefers-reduced-motion: reduce)`).matches,q=!0,J=0,Y=0,X=0,Z=0;u.onpointerdown=e=>{e.isPrimary&&(X=e.clientX,Z=e.clientY,u.setPointerCapture(e.pointerId))},u.onpointermove=e=>{if(!e.isPrimary||!u.hasPointerCapture(e.pointerId))return;let t=Math.min(.16,.125*innerWidth/innerHeight);J=Math.min(t,Math.max(-t,J-(e.clientX-X)/innerHeight)),Y=Math.min(.09,Math.max(-.09,Y+(e.clientY-Z)/innerHeight)),X=e.clientX,Z=e.clientY,q=!0},u.ondblclick=()=>{J=Y=0,q=!0},window.onkeydown=e=>{e.code===`Space`&&!e.repeat&&(K=!K)},window.onresize=()=>{q=!0};let Q=new Float32Array(12);function $(e){if(a||(requestAnimationFrame($),K&&!q))return;K||(W+=Math.min(.05,(e-G)*.001)),G=e,q=!1;let t=Math.min(Math.max(devicePixelRatio,1.25),Math.sqrt(29e5/(innerWidth*innerHeight)),i.limits.maxTextureDimension2D/Math.max(innerWidth,innerHeight)),n=Math.max(64,Math.round(innerWidth*t)),r=Math.max(64,Math.round(innerHeight*t));U&&U.w===n&&U.h===r||(U?.destroy(),u.width=n,u.height=r,U=H(n,r)),Q.set([n,r,W,n/r,J,Y,.17*n/r-J,.39-Y,y]),i.queue.writeBuffer(b,0,Q);let o=i.createCommandEncoder(),s=o.beginRenderPass({colorAttachments:[{view:U.view,loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:U.depth,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}});s.setBindGroup(0,V),s.setPipeline(k),s.draw(3);function c(e,t){s.setPipeline(e);for(let e of t)s.setVertexBuffer(0,e.vertices),s.setVertexBuffer(1,e.instances),s.setIndexBuffer(e.indices,`uint32`),s.drawIndexed(e.count,e.copies)}c(A,B.opaque),(y===0||y>=4)&&(c(A,B.schools),c(N,[P])),c(y===1||y===2?A:j,B.fins),(y===0||y>=4)&&(s.setPipeline(M),s.draw(6,1820)),s.end();function l(e,t,n){let r=o.beginRenderPass({colorAttachments:[{view:n,loadOp:`clear`,storeOp:`store`}]});r.setPipeline(e),r.setBindGroup(0,t),r.draw(3),r.end()}if(y===0||y>=5)for(let e=0;e<6;e++)l(e?L:I,U.steps[e],U.mips[e]);l(R,U.output,p.getCurrentTexture().createView()),i.queue.submit([o.finish()])}d.textContent=``,requestAnimationFrame($)}p().catch(f);