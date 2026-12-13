@vertex fn frond(v:Vertex) -> Vary {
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
