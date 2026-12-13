@group(0) @binding(2) var maps: texture_2d_array<f32>;
@group(0) @binding(3) var shadows: texture_depth_2d;
@group(0) @binding(4) var shadowSampler: sampler_comparison;
@group(0) @binding(5) var foliage: texture_2d<f32>;
@group(0) @binding(6) var trees: texture_2d<f32>;

struct Vertex {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) @interpolate(flat) id: u32,
  @location(2) world: vec3f,
  @location(3) normal: vec3f,
}
@vertex fn shadow(@location(0) p: vec3f) -> @builtin(position) vec4f {
  return frame.lightVP*vec4f(p,1);
}
@vertex fn vert(@location(0) p:vec3f, @location(1) n:vec3f, @location(2) uv:vec2f, @builtin(instance_index) id:u32, @builtin(vertex_index) vi:u32) -> Vertex {
  if id>=32u {
    let quad=array<vec2f,6>(vec2f(-1,-1),vec2f(1,-1),vec2f(-1,1),vec2f(-1,1),vec2f(1,-1),vec2f(1,1));
    let d=quad[vi]*1.27;
    let center=vec3f(7.643,38.295,21.59+3.717*f32(id-32u));
    let plate=center+vec3f(.792*d.x,.611*d.x,d.y);
    return Vertex(frame.vp*vec4f(plate,1),vec2f(0),id,plate,vec3f(.611,-.792,0));
  }
  return Vertex(frame.vp*vec4f(p,1),uv,id,p,n);
}

fn visibility(p:vec3f,n:vec3f) -> f32 {
  let light=(frame.lightVP*vec4f(p+n*.049,1.)).xyz;
  let q=light.xy*vec2f(.5,-.5)+.5;
  var sum=0.;
  for (var j=-1;j<=1;j++) {
    for (var i=-1;i<=1;i++) {
      sum+=textureSampleCompareLevel(shadows,shadowSampler,q+vec2f(f32(i),f32(j))*.00045,light.z-.00022);
    }
  }
  return smoothstep(.22,.81,sum/9.);
}
fn pool(p:vec3f,bulb:vec3f,size:f32) -> f32 {
  let d=(p-bulb)/size;
  return 1./sq(1.+dot(d,d));
}
fn lamp(p:vec3f) -> f32 {
  return pool(p,vec3f(34,4.2,22),6.)+pool(p,vec3f(24.5,-32,21),7.)+
         pool(p,vec3f(29,-27,21),6.)+pool(p,vec3f(17.5,24,37.7),5.)+
         pool(p,vec3f(68,28.8,45.5),9.);
}

@fragment fn paint(in:Vertex) -> @location(0) vec4f {
  let material=in.id%8u;
  let p=in.world;
  let n=normalize(in.normal);
  let q=design(in.clip.xy/frame.screen);
  let staged=frame.stage>.5;
  let view=normalize(vec3f(102.2,-18.7,6.)-p);
  if staged && frame.stage<1.5 {
    let key=normalize(vec3f(.62,-.42,.66));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.55,.95,1.-abs(dot(n,view)))*(.4+.6*max(n.z,0.));
    return vec4f(vec3f(.86,.855,.84)*(.22+.78*ndl)+vec3f(.10,.105,.12)*max(n.z,0.)+vec3f(.20,.195,.19)*rim,1.);
  }
  if staged && frame.stage<2.5 {
    var base=select(textureSampleLevel(maps,linear,in.uv,in.id/8u,0.).rgb,vec3f(.95,.92,.82),in.id>=32u);
    if material==5u && in.id<32u {base=vec3f(.19,.145,.18);}
    let key=normalize(vec3f(.62,-.42,.66));
    let ndl=max(dot(n,key),0.);
    let rim=smoothstep(.66,.96,1.-abs(dot(n,view)));
    let c=base*(vec3f(.44,.45,.49)+vec3f(.58,.56,.52)*ndl)+base*vec3f(.08,.10,.16)*max(n.z,0.)+base*.08*rim;
    return vec4f(c,1.);
  }
  if in.id>=32u {return vec4f(mix(vec3f(1.09,1.02,.84),vec3f(.24,.046,.024),frame.night),1.);}
  if (!staged || frame.stage>3.5) && p.y>82. && textureSampleLevel(trees,linear,atlas(q),0.).a>.38 {discard;}
  var base=textureSampleLevel(maps,linear,in.uv,in.id/8u,0.).rgb;
  if material==5u {base=vec3f(.19,.145,.18);}
  let y=dot(base,vec3f(.24,.64,.12));
  let outside=material<=2u;
  let sign=p.x>6.4 && p.x<8.9 && p.y>37.3 && p.z>20. && p.z<38.;
  let awning=outside && p.y< -16. && p.z>22. && p.z<27.2 && p.x>21.4 && p.x<33.85 && p.y> -35.65;
  let fabric=awning && base.b>base.r+.16;
  let grain=fbm(p.xy*1.9+p.z*vec2f(0,1.9))-.5;
  var color:vec3f;
  if frame.night==0. {
    let sun=normalize(vec3f(.19,-.59,.82));
    let nl=dot(n,sun);
    let diffuse=smoothstep(.045,.112,nl);
    let shadow=visibility(p,n);
    // Project an off-camera crown onto the plaster, leaving pools of white light.
    let uv=crownUV((q-vec2f(308,492))*1.41);
    let canopy=textureSampleLevel(foliage,linear,uv,0.).a;
    let dap=fbm(q*.019+vec2f(4,8));
    let crown=textureSampleLevel(foliage,linear,crownUV((q-vec2f(411,431))*1.49),0.).a;
    var dapple=smoothstep(.39,.86,canopy+crown*.7+dap*.52)*smoothstep(471.,489.,q.y);
    if staged && frame.stage<3.5 {dapple=0.;}
    let sunlit=shadow*diffuse*(1.-dapple);
    let ambient=vec3f(.50,.59,.84)+vec3f(.13,.135,.14)*n.z+vec3f(.055,.02,.005)*(1.-smoothstep(11.,38.,p.z));
    let sky=vec3f(.017,.047,.134)+vec3f(.03,.055,.087)*max(n.z,0.);
    let cool=base*ambient+sky*(.67+.33*y);
    let hot=base*vec3f(1.058,1.045,.988)+vec3f(.07,.055,.027)*y;
    color=mix(cool,hot,sunlit);
    color+=vec3f(.064,.118,.162)*smoothstep(28.,43.,p.z)*y;
    color*=mix(vec3f(.93,.91,.93),vec3f(1.),smoothstep(23.,41.,p.z));
    color-=vec3f(.10,.084,.05)*smoothstep(740.,950.,q.y)*y;
    if !outside {color=base*vec3f(.95,.81,.76)+vec3f(.017,.031,.108);}
    if fabric {color=base*vec3f(.37,.85,.82)+vec3f(.012,.042,.054);}
    if material==2u { color=mix(vec3f(.62,.58,.51),vec3f(1.15,1.05,.84),sat(base.r)); }
    if sign {color=select(vec3f(.2,.35,.58),vec3f(.78,.123,.11),base.r>base.g+.07);}
    let edge=pow(1.-abs(dot(n,normalize(vec3f(102.2,-18.7,6.)-p))),3.);
    color+=vec3f(.14,.23,.34)*edge*max(0.,n.z)*shadow;
  } else {
    let warm=vec3f(1.,.54,.21);
    let bounce=lamp(p);
    color=base*vec3f(.105,.17,.353)+vec3f(.008,.015,.063);
    color+=base*vec3f(.13,.2,.28)*smoothstep(.28,.38,dot(n,vec3f(.2,-.54,.81)));
    color+=warm*(base+.27)*bounce*1.36;
    color+=vec3f(.032,.066,.112)*smoothstep(31.,44.,p.z)*y;
    let windows=pool(p,vec3f(32,-10,15),10.)+pool(p,vec3f(25,-27,16),11.)+pool(p,vec3f(24,10,16),10.);
    color+=vec3f(1.,.45,.22)*windows*(base*.34+.09);
    if !outside {
      color=base*vec3f(1.66,1.13,.62)+y*vec3f(.19,.069,.018)+vec3f(.036,.019,.033);
    }
    if fabric {color=base*vec3f(.34,.48,.68)+vec3f(.017,.057,.115);}
    if awning && y>.73 && p.z<24.5 {color=vec3f(1.48,1.29,1.08);}
    if sign {color=select(vec3f(.46,.033,.025),vec3f(2.,.79,.27),base.r>base.g+.07);}
    if material==2u || material==4u {color=vec3f(3.,2.08,1.1);}
  }
  color+=grain*.06*y;
  return vec4f(color,1);
}

@fragment fn glass(in:Vertex) -> @location(0) vec4f {
  if frame.stage>1.5 && frame.stage<2.5 {return vec4f(.85,.88,.92,.08);}
  let q=design(in.clip.xy/frame.screen);
  var reflection=textureSampleLevel(foliage,linear,crownUV(vec2f(760.-q.x,965.-q.y)*1.7),0.).a;
  if frame.stage>2.5 && frame.stage<3.5 {reflection=0.;}
  let streak=smoothstep(.82,.87,fract((q.x+q.y*.39)*.009));
  if frame.night>0. {return vec4f(.19,.36,.71,.033+.017*streak);}
  let color=mix(vec3f(.26,.66,1.),vec3f(.046,.29,.35),reflection);
  return vec4f(color,.095+.046*streak);
}
