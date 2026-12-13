@group(0) @binding(1) var depths: texture_depth_2d;
@group(0) @binding(2) var pcf: sampler_comparison;

struct Vertex {
  @builtin(position) clip: vec4f,
  @location(0) p: vec3f,
  @location(1) n: vec4f,
  @location(2) color: vec4f,
}
@vertex fn shadow(@location(0) p: vec3f) -> @builtin(position) vec4f {
  return g.light * vec4f(p,1);
}
@vertex fn house(@location(0) p: vec3f,@location(1) n: vec4f,@location(2) c: vec4f) -> Vertex {
  var q=p;
  if (c.a*255.>19.) {
    let breeze=sin(4.*p.z+2.*p.y-g.time*1.47)+.46*sin(8.*p.x+g.time*2.32);
    q+=vec3f(.003,.003,-.007)*breeze*c.g;
  }
  return Vertex(g.vp*vec4f(q,1),q,n,c);
}
fn visibility(p: vec3f, bias:f32) -> f32 {
  let q = (g.light*vec4f(p,1)).xyz;
  let uv = q.xy*vec2f(.5,-.5)+.5;
  var v=0.;
  for (var i=0; i<4; i++) {
    let d=vec2f(f32(i&1),f32(i>>1))-.5;
    v += textureSampleCompareLevel(depths,pcf,uv+d*.00055,q.z-bias);
  }
  return v*.25;
}
// Surface codes follow the stroke groups in house.ts.
fn daylight(f:Vertex, id:i32, surface:i32, c:vec3f, lit:f32, rim:f32) -> vec3f {
  let p=f.p;
  let v=f.color.rgb;
  let up=abs(f.n.y);
  let ambient=.78+.21*smoothstep(-.2,1.1,p.y)+.115*up;
  if (id>=20 || surface==4) {
    // A blue-green interior to each tuft, with sun coming through leaf tips.
    let t=select(.22*v.r+.37*v.g+.41*v.b,c.g+.16,surface==4);
    let green=mix(vec3f(.012,.162,.226),vec3f(.107,.59,.367),t*t);
    let gold=mix(vec3f(.107,.326,.027),vec3f(.806,.69,.045),smoothstep(.25,.87,t));
    if (id==21) {
      return mix(vec3f(1.,.132,.204),vec3f(1.32,1.02,.485),v.r)*(.65+.4*lit+.25*v.g);
    }
    return green*ambient+lit*gold+rim*vec3f(.27,.242,.1);
  }
  if (id==10) {
    // Glazing picks up the blue sky, with a sliver of cloud reflection.
    let h=select((p.y-.16)*4.,(p.y-.61)*4.5,p.y>.5);
    let s=select(p.x,p.z,p.x>.36 && p.z<.6);
    let stripe=fract(h*.72+s*2.21+dot(normalize(g.eye-p),vec3f(.19,0.,-.25)));
    var glass=mix(vec3f(.067,.178,.282),vec3f(.267,.711,.911),smoothstep(0.,.96,h));
    glass+=vec3f(.35,.372,.361)*(1.-smoothstep(.025,.063,abs(stripe-.656)));
    glass+=.046*sin(108.*s+1.);
    if (p.x>.63 && p.y>.54) {
      let bar=min(abs(p.z-.377),abs(p.y-.744));
      glass=mix(vec3f(.243,.175,.189),glass,smoothstep(.004,.007,bar));
    }
    return glass;
  }
  if (id==11) {return vec3f(.878,.334,.147)*(.65+.38*lit);}
  if (id==12) {return vec3f(.19,.557,.792)*(.67+.4*lit);}
  if (id==16) {return vec3f(.139,.15,.207);}
  if (id==17) {return vec3f(.82,.907,1.)*(.67+.43*lit);}
  if (id>0) {return c*vec3f(.753,.704,.551)+.11;}

  // Restore daylight pigments from the hand-painted strokes rather than
  // washing out the whole model with a screen-space exposure change.
  let value=dot(c,vec3f(.3,.5,.2));
  var albedo=c*vec3f(1.34,1.17,.99);
  if (surface==1) {albedo=vec3f(1.,.926,.766)*(.378+1.34*value);}
  if (surface==2) {albedo=vec3f(.317,.665,.783)*(.165+1.33*value);}
  if (surface==3) {albedo=vec3f(.982,.387,.198)*(.094+1.65*value);}
  if (surface==5) {albedo=vec3f(.954,.72,.49)*(.115+1.34*value);}
  if (surface==6) {albedo=vec3f(.888,.473,.212)*(.136+1.23*value);}
  let sky=vec3f(.49,.638,.884)*ambient;
  let sun=select(vec3f(.822,.666,.409),vec3f(.524,.435,.252),surface==1)*lit;
  var col=albedo*(sky+sun)+vec3f(.011,.043,.097);
  col+=rim*vec3f(.326,.306,.234)*select(1.,.25,surface==1);
  col+=vec3f(.134,.191,.236)*smoothstep(.065,1.49,-p.y);
  return col;
}
@fragment fn paint(f: Vertex) -> @location(0) vec4f {
  let c=pow(f.color.rgb,vec3f(.4545));
  let id=i32(round(f.color.a*255.));
  let V=normalize(g.eye-f.p);
  let N=f.n.xyz/max(length(f.n.xyz),.001);
  if (g.original>0.) {return vec4f(c,1./f.clip.w);}
  let p=f.p;
  if (p.x < -.29 && p.y < -.32 && id==0) {discard;} // satellite panel behind the island
  let staged=g.stage>.5;
  if (staged && g.stage<2.5) {
    let Nf=select(-N,N,dot(N,V)>=0.);
    let studioKey=normalize(vec3f(.62,.64,-.45));
    let ndl=max(dot(Nf,studioKey),0.);
    if (g.stage<1.5) {
      let rim=smoothstep(.55,.95,1.-abs(dot(Nf,V)))*(.4+.6*max(Nf.y,0.));
      let clay=vec3f(.86,.855,.84)*(.22+.78*ndl)+vec3f(.10,.105,.12)*max(Nf.y,0.)+vec3f(.20,.195,.19)*rim;
      return vec4f(clay,1./f.clip.w);
    }
    let rim=smoothstep(.66,.96,1.-abs(dot(Nf,V)));
    let base=select(c,clamp(c,vec3f(0.),vec3f(1.)),id>0);
    let flatLit=base*(vec3f(.45,.46,.50)+vec3f(.57,.55,.51)*ndl)+base*vec3f(.08,.10,.16)*max(Nf.y,0.)+base*.08*rim;
    return vec4f(flatLit,1./f.clip.w);
  }
  let nl=abs(dot(N,g.key));
  // A thicker shadow bias lets the painted clapboards read as one wall
  // rather than outlining every stroke in white under the high sun.
  let surface=i32(round(f.n.w*127.));
  let wall=g.noon>0. && (surface==1 || surface==5);
  let diffuse=.25+.55*smoothstep(.16,.38,nl)+.2*smoothstep(.7,.77,nl);
  let lit=visibility(p,select(.00048,.0039,wall))*select(diffuse,.58+.33*diffuse,wall);
  let rim=pow(1.-min(abs(dot(N,V)),1.),4.)*lit;
  if (g.noon>0.) {return vec4f(daylight(f,id,surface,c,lit,rim),1./f.clip.w);}
  let ambient=.56+.34*smoothstep(-.12,1.26,p.y)+.17*abs(N.y);
  var col=c*vec3f(.65,.92,1.185)*ambient+vec3f(.017,.032,.088);
  col+=lit*(c*vec3f(.91,.48,.22)+vec3f(.154,.076,.035))+rim*vec3f(.54,.26,.07);
  let warm=exp(-7.*distance(p,vec3f(.62,.284,-.2)))+.7*exp(-8.*distance(p,vec3f(.64,.7,.39)))+.7*exp(-9.*distance(p,vec3f(.54,.68,.71)));
  col+=vec3f(1.,.37,.072)*warm;
  if (id>=20) {
    let v=f.color.rgb;
    let light=clamp(.25*v.r+.28*v.g+.43*v.b-.15,.0,1.);
    col=mix(vec3f(.02,.048,.16),vec3f(.069,.398,.39),light*light*1.7);
    col+=vec3f(.09,.081,.16)*max(0.,p.y)+vec3f(.031,.037,.072);
    col+=lit*mix(vec3f(.38,.29,.12),vec3f(1.08,.73,.092),smoothstep(.32,.65,light));
    if (id==21) { col=mix(vec3f(1.14,.24,.27),vec3f(1.22,.95,.55),v.r)*(.56+v.g*.53); }
  } else if (id>0) {
    col=c*vec3f(1.96,1.2,.74);
    if (id==10) {
      let height=select((p.y-.16)*4.,(p.y-.61)*4.5,p.y>.5);
      col=mix(vec3f(1.18,.37,.074),vec3f(1.75,1.08,.59),smoothstep(0.,.94,height));
      col*=.95+.05*sin(p.z*112.+1.);
      if (p.x>.63 && p.y>.54) {
        let bar=min(abs(p.z-.377),abs(p.y-.744));
        col=mix(vec3f(.54,.207,.145),col,smoothstep(.004,.007,bar));
      }
    }
    if (id==11 || id==12) {col=vec3f(1.65,.47,.093);}
    if (id==16) {col=vec3f(.107,.071,.132);}
    if (id==17) {col=vec3f(3.6,1.26,.25);}
  }
  // Peach light scattered up from the cloud deck, strongest at the tip.
  if (!staged || g.stage>3.5) {
    col+=vec3f(.145,.078,.126)*smoothstep(.19,1.56,-p.y);
  }
  return vec4f(col,1./f.clip.w);
}

struct Spark {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) light: f32,
}
@vertex fn mote(@builtin(vertex_index) vertex:u32,@builtin(instance_index) instance:u32) -> Spark {
  let id=f32(instance)+1.;
  let seed=fract(vec4f(.38197,.197491,.64928,.431113)*id);
  let t=g.time*(.36+seed.w*.21);
  let a=seed.x*6.283185+.13*t;
  let r=.78+1.61*seed.y*seed.y;
  let p=vec3f(cos(a)*r,-.24+.19*sin(1.17*t+id)+2.2*(seed.z-.5),sin(a)*r);
  let q=g.vp*vec4f(p,1.);
  let xy=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(1,1),vec2f(-1,-1),vec2f(1,1),vec2f(-1,1))[vertex];
  let offset=(.019+.026*seed.w)*xy*vec2f(length(vec3f(g.vp[0].x,g.vp[1].x,g.vp[2].x)),length(vec3f(g.vp[0].y,g.vp[1].y,g.vp[2].y)));
  let light=smoothstep(-.38,1.,sin(2.6*t+id*13.))*smoothstep(.5,2.,q.w);
  return Spark(q+vec4f(offset,0,0),xy,light);
}
@fragment fn pollen(i:Spark) -> @location(0) vec4f {
  let r=length(i.uv);
  let f=(1.25*exp(-113.*r*r)+.35*exp(-4.5*r))*i.light;
  return vec4f(vec3f(1.5,.88,.31)*f,0.);
}

struct Screen { @builtin(position) clip: vec4f, @location(0) ray: vec3f }
@vertex fn quad(@builtin(vertex_index) i: u32) -> Screen {
  let q=vec2f(f32((i<<1)&2),f32(i&2))*2.-1.;
  let p=g.inv*vec4f(q,1,1);
  return Screen(vec4f(q,1,1),p.xyz-g.eye*p.w);
}

