@group(0) @binding(2) var towers: texture_2d<f32>;
@group(0) @binding(3) var grove: texture_2d<f32>;

fn cumulus(p:vec2f) -> vec4f {
  // The relief atlas stores sunlight, sky visibility and coverage, not RGB.
  let a=textureSampleLevel(towers,linear,atlas(p),0.).rgb;
  let fringe=fbm(p*.046)-.5;
  let s=a.r*.58+(a.g-.5)*1.22+fringe*.107;
  let base=mix(vec3f(.28,.48,.81),vec3f(.53,.736,.976),smoothstep(-.28,.10,s));
  var color=mix(base,vec3f(.75,.881,1.),smoothstep(.10,.31,s));
  color=mix(color,vec3f(.89,.956,1.02),smoothstep(.36,.52,s));
  color+=vec3f(.18,.115,.05)*smoothstep(.56,.87,s);
  color=mix(color,vec3f(.63,.873,1),smoothstep(230.,920.,p.y)*.6);
  if frame.night>0. {
    color=mix(vec3f(.052,.091,.245),vec3f(.22,.39,.64),smoothstep(-.1,.84,s));
    color+=vec3f(.18,.24,.26)*smoothstep(.75,1.07,s);
  }
  let holes=smoothstep(.53,.82,fbm(p*.024))*smoothstep(.45,.96,a.r);
  return vec4f(color,sat(a.b*(1.-.27*holes))*smoothstep(0.,32.,p.y));
}

fn noon(p: vec2f) -> vec4f {
  let y=sat((p.y+40.)/920.);
  var c=mix(vec3f(.027,.157,.549),vec3f(.0,.585,.938),smoothstep(-.14,.54,y));
  c=mix(c,vec3f(.39,.861,1.),smoothstep(.32,.93,y));
  let sun=length((p-vec2f(-90,-75))*vec2f(.86,1));
  c+=vec3f(.39,.48,.47)*exp(-sun*.0027);
  // Long ice-crystal streamers, warped on two scales.
  let wind=vec2f(p.x, p.y+.27*p.x-.00014*sq(p.x-790.));
  let w=fbm(wind/vec2f(515,107));
  let ice=fbm(wind/vec2f(244,33)+vec2f(2,w*2.3));
  c=mix(c,vec3f(.82,.95,1.08),smoothstep(.535,.85,.52*w+.48*ice)*.57);
  let vapor=fbm(wind/vec2f(290,94)+vec2f(47.3,ice*.67));
  c=mix(c,vec3f(.9,.98,1.05),smoothstep(.638,.78,vapor)*.9*smoothstep(45.,430.,p.y));
  if frame.stage>2.5 && frame.stage<3.5 {return vec4f(c,0.);}
  let cloud=cumulus(p);
  return vec4f(mix(c,cloud.rgb,cloud.a),cloud.a);
}

fn stars(p:vec2f,scale:f32,brightness:f32) -> vec3f {
  let id=floor(p/scale);
  let k=hash(id+47.);
  let o=vec2f(hash(id+12.),hash(id-4.))*.76+.12;
  let v=(fract(p/scale)-o)*scale;
  let r=length(v);
  let mag=pow(k,5.);
  let m=brightness*(.06+.94*mag);
  let radius=max(480./frame.screen.y,.37+min(scale,120.)*.006*mag);
  let point=exp(-sq(r/radius))+.21*exp(-r*.49/radius);
  let tint=mix(vec3f(.55,.76,1.),vec3f(1.,.95,.84),hash(id+18.));
  let rays=exp(-abs(v.x*v.y)*.47-r*.145)*smoothstep(1.26,1.94,m);
  return tint*(point*m+.61*rays);
}

fn midnight(p: vec2f) -> vec4f {
  let h=sat((p.y+90.)/955.);
  var c=mix(vec3f(.009,.018,.098),vec3f(.044,.123,.325),smoothstep(0.,.66,h));
  c=mix(c,vec3f(.074,.412,.67),smoothstep(.49,.99,h));
  // Milky Way: several luminous arms separated by a winding dust lane.
  let g=vec2f(dot(p,vec2f(.8,-.6)), dot(p-vec2f(690,220),vec2f(.6,.8)));
  let f=fbm(g/213.);
  let cloud=fbm(g/87.+f*1.5);
  let filaments=fbm(g/31.+cloud*2.);
  let across=g.y+102.*(f-.5)+45.*sin(g.x*.006);
  let dust=smoothstep(.4,.71,cloud*.73+filaments*.27);
  let band=exp(-sq(across/177.));
  let spine=exp(-sq(across/66.))*(1.-.84*exp(-sq((across+51.*(cloud-.5))/17.)));
  let gas=(.53*band+.89*spine)*(.071+f*.25+dust*.7)*(.38+filaments);
  c+=mix(vec3f(.18,.53,.76),vec3f(.63,.37,.81),smoothstep(.33,.69,f)) * gas;
  c+=vec3f(.12,.043,.22)*smoothstep(.39,.75,f)*band;
  let star=stars(p,132.,2.85)+stars(p+8.,38.,1.4)+stars(p,18.,.87)+stars(p,8.,.46);
  c+=(star+stars(p,4.,.62)*gas*2.6)*(1.-h*h);
  let moon=p-vec2f(mix(410.,578.,smoothstep(970.,1850.,frame.extent.y)),159);
  let r=length(moon);
  let phase=smoothstep(33.,35.,length(moon-vec2f(13,-7)));
  let limb=1.-smoothstep(30.2,31.5,r);
  c=mix(c,vec3f(.061,.103,.246),.42*(1.-smoothstep(24.,39.,r)));
  c+=vec3f(1.42,1.62,1.67)*phase*limb;
  c+=vec3f(.26,.45,.82)*(.36*exp(-r/119.)+.34*exp(-abs(r-31.)/17.)*smoothstep(-.5,.79,dot(moon,vec2f(-.033,.02))));
  if frame.stage>2.5 && frame.stage<3.5 {return vec4f(c,0.);}
  let low=cumulus(vec2f(p.x,p.y*1.45-643.));
  return vec4f(mix(c,low.rgb,low.a*.88),low.a);
}

@fragment fn sky(@builtin(position) pixel: vec4f) -> @location(0) vec4f {
  let uv=pixel.xy/frame.screen;
  if frame.stage>.5 && frame.stage<2.5 {
    return vec4f(mix(vec3f(.43,.46,.51),vec3f(.92,.92,.92),smoothstep(.05,.95,uv.y)),0.);
  }
  let p=design(uv);
  let q=heavens(uv);
  var col:vec4f;
  if frame.night>0. {col=midnight(q);} else {col=noon(q);}
  if frame.stage>2.5 && frame.stage<3.5 {return col;}
  let trees=textureSampleLevel(grove,linear,atlas(p),0.);
  var leaves=trees.rgb;
  if frame.night>0. {
    leaves=leaves*vec3f(.12,.27,.38)+vec3f(.003,.012,.058);
  }
  // Alpha doubles as the occlusion matte for animated elements of the sky.
  return mix(col,vec4f(leaves,1.),trees.a);
}
