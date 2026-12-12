@group(0) @binding(2) var sheet: texture_2d<f32>;
@group(1) @binding(0) var shadowMap: texture_depth_2d;
@group(1) @binding(1) var compare: sampler_comparison;

// Directional light. World-space projection is shared by the main and reflected views.
fn direction() -> vec3f { return mix(vec3f(-.582,.752,.309), vec3f(-.948,.281,-.149),frame.dusk); }
fn projectLight(p: vec3f) -> vec3f {
  let keyDir = direction();
  let right = normalize(vec3f(keyDir.y,-keyDir.x,0));
  let up = cross(keyDir,right);
  return vec3f(dot(p,right)/5.7,dot(p,up)/5.7,.5-dot(p,keyDir)/14.);
}
fn sunlight(p: vec3f) -> f32 {
  let q = projectLight(p);
  let st = q.xy*vec2f(.5,-.5)+.5;
  if (any(abs(q.xy)>vec2f(.998))) {return 1.;}
  if (frame.low > .5) {
    return textureSampleCompareLevel(shadowMap,compare,st,q.z-.00085);
  }
  var s = 0.;
  let texel = 1./vec2f(textureDimensions(shadowMap));
  for(var i=0u;i<4u;i++) {
    let offset = vec2f(f32(i&1u),f32(i>>1u))*1.48-.74;
    s += textureSampleCompareLevel(shadowMap,compare,st+offset*texel,q.z-.00085);
  }
  return s*.25;
}
struct Varying {
  @builtin(position) clip: vec4f,
  @location(0) pos: vec3f,
  @location(1) normal: vec3f,
  @location(2) uv: vec2f,
  @location(3) @interpolate(flat) id: u32,
  @location(4) film: vec2f,
}
fn spin(v: vec3f, pivot: vec3f, axis: vec3f, angle: f32) -> vec3f {
  let p = v-pivot;
  return pivot + p*cos(angle) + cross(axis,p)*sin(angle) + axis*dot(axis,p)*(1.-cos(angle));
}
@vertex fn vs(@location(0) position: vec3f, @location(1) normal: vec3f,
              @location(2) uv: vec2f, @location(3) material: f32,
              @builtin(instance_index) mirror: u32) -> Varying {
  let id = u32(material);
  var p = position;
  var n = normal;
  if (id==2u) { p = spin(p,vec3f(2.8101,.97985,-1.1053),normalize(vec3f(.0154,-.0887,1)),frame.time*-.31); }
  if (id==3u) {
    let axis = normalize(vec3f(.402,0,1));
    p = spin(p,vec3f(3.1403,-1.2976,-1.1121),axis,frame.time*.47);
    n = spin(n,vec3f(0),axis,frame.time*.47);
  }
  // Camera recovered from TEXCOORD_1. Keep the buildings registered, but extend
  // the framing cards out to the edges of the wider gate.
  let d = 11.993 - p.z + p.x*.005;
  var f = vec2f(.5,.555) + .858*vec2f((p.x+.028+p.z*.005)*1.133,-p.y*2.015)/d;
  switch id {
    case 63u: {f = (f-vec2f(.117,.77))*vec2f(1.22,1.12)+vec2f(-.025,.77);}
    case 66u: {f = vec2f(f.x+.162, (f.y-.57)*1.61+.57);}
    case 81u: {f += vec2f(-.093,.095);}
    case 82u: {f += vec2f(.148,.076);}
    case 12u: {f.x = (f.x-.291)*1.44+.267; f.y += .014;}
    case 24u: {f.y += .016;}
    default: {}
  }
  let original = f;
  if (mirror==1u) {
    // Reflect about lake level. The far islands use a forced-perspective shoreline.
    var waterline = .555+1.73*1.74/d;
    if(id==36u || id==37u || id==61u) {waterline = .699;}
    if(id==63u) {waterline = .76;}
    f.y = waterline*2.-f.y;
    if(id>=81u || id==66u || id==9u) {f.y = 3.;}
  }
  let xy = (screenCoord(f)-.5)*d;
  var clip = vec4f(xy*vec2f(2,-2),d-1.,d);
  if (mirror==2u) {clip = vec4f(projectLight(p),1.);}
  return Varying(clip,p,n,uv,id,original);
}

fn leafCard(m: u32) -> bool {return m==63u || m==66u || m>=81u;}
@fragment fn castShadow(v: Varying) {
  if(v.id==9u || leafCard(v.id) || any(v.uv<vec2f(0)) || any(v.uv>vec2f(1))) {discard;}
  if(textureSampleLevel(sheet,linear,v.uv,0.).a<.43) {discard;}
}

@fragment fn fs(v: Varying) -> @location(0) vec4f {
  var sampleUV = v.uv;
  let canopy = v.id==63u && v.film.y<.52;
  if(canopy){
    let drift = vec2f(.22,.09)*sin(frame.time*1.3);
    sampleUV += .006*(fbmFast(v.film*vec2f(103,64)+drift)-.5);
  }
  let ink = textureSample(sheet,linear,sampleUV);
  if (ink.a<.39 || any(v.uv<vec2f(0)) || any(v.uv>vec2f(1))) { discard; }
  let m = v.id;
  let uv = v.film;
  var c = ink.rgb/ink.a;
  if(m==3u) { c *= vec3f(.56,.33,.19)*(.65+.35*abs(v.normal.z)); }
  if(frame.mode==1.) { return vec4f(c,1); }
  let offset = vec2f(-4.,-7.)/vec2f(textureDimensions(sheet));
  let edge = 1.-textureSampleLevel(sheet,linear,sampleUV+offset,0.).a;
  let l = lum(c);
  let n = normalize(v.normal);
  let lighting = dot(n,direction());
  let leaf = leafCard(m);
  let visibility = select(sunlight(v.pos),1.,leaf);
  var green = smoothstep(.001,.093,c.g-c.r)*smoothstep(.013,.125,c.g-c.b);
  if (m==26u || m==27u || m==28u || m==61u) { green = 0.; }
  let pattern = fbmFast(uv*vec2f(46.,36.)+.14*sin(frame.time*.55));
  let patches = smoothstep(.48,.54,pattern);
  let glare = 1.-smoothstep(.095,.42,distance(uv*vec2f(aspect,1),sun()*vec2f(aspect,1)));
  // Separate warm paper and ink; compress dark pencil marks into chromatic blues.
  let shade = vec3f(.054,.094,.214)+c*vec3f(.704,.739,1.016);
  let lit = (c-.32)*vec3f(1.29,1.18,1.16)+vec3f(.48,.446,.446)+vec3f(.032,.013,.081)*smoothstep(.24,.71,l);
  let key = smoothstep(.34,.599,l+.135*lighting+.024*patches);
  c = mix(shade,lit,key);
  let red = smoothstep(.115,.27,ink.r-ink.g);
  c += vec3f(.24,.044,.007)*red;
  if (m==65u) { c *= .88; }
  if (m==3u) {
    c = mix(vec3f(.196,.135,.201),vec3f(.94,.55,.238),.21+.79*smoothstep(.16,.22,abs(lighting)))*ink.rgb;
  }
  if (leaf || green>.0) {
    var detail = pattern;
    if (frame.low <= .5) { detail = fbm(uv*vec2f(205.,134.)+.15*sin(frame.time*.8)); }
    let a = l+.087*patches+.205*glare+.25*(detail-.5);
    let deep = vec3f(.017,.066,.151)+vec3f(.045,.48,.45)*l;
    let mid = vec3f(.004,.32,.314)+vec3f(.27,.54,-.066)*l;
    let gold = vec3f(.405,.724,.138)+vec3f(1.35,.599,.352)*(a-.48);
    var plant = mix(deep,mid,smoothstep(.256,.371,a));
    plant = mix(plant,gold,smoothstep(.456,.573,a));
    plant += .26*(ink.rgb-l);
    c = mix(c,plant,max(green,select(0.,.72,leaf)));
    if (m==20u || m==19u) {
      let shadow = 1.-smoothstep(.343,.373,uv.x-.073*pattern-.023*detail+.06*(.806-uv.y));
      c = mix(c,c*vec3f(.3,.62,.73)+vec3f(.008,.048,.144),shadow);
    }
  }
  let bounce = vec3f(.044,.064,.151)+vec3f(.61,.675,.803)*c;
  c = mix(bounce,c,visibility);
  c += vec3f(.91,.77,.58)*edge*(.13+.42*key)*visibility;
  let foreground = m==66u || m>=81u;
  if (foreground) {
    let interiorLight = smoothstep(.45,.65,pattern);
    c *= vec3f(.54,.71,.88)+vec3f(.13,.12,.094)*interiorLight;
  }
  let air = smoothstep(1.5,6.,-v.pos.z)*.48;
  c = mix(c,vec3f(.41,.794,1.),air);
  if (frame.dusk==1.) {
    // Azure sky fill survives in the shadows; the low sun grazes the roofs.
    let tint = mix(vec3f(.16,.156,.30),vec3f(.52,.41,.654),l);
    var twilight = c*tint+vec3f(.052,.045,.139)*(.4+.6*l);
    let light = smoothstep(.22,.46,lighting+.17*key)*visibility;
    var golden = (edge*.8+.69*light)*(.51+.49*key);
    if (m==19u || m==20u || m==65u) { golden *= .53; }
    if (m==36u || m==37u) { golden *= .23; }
    twilight += vec3f(1.27,.545,.122)*golden*(.42+c);
    twilight += vec3f(.207,.088,.127)*air;
    twilight += vec3f(.32,.115,.051)*glare;
    c = twilight;
    if (canopy) {
      let goldenRim = 1.-textureSampleLevel(sheet,linear,sampleUV+vec2f(.007,-.003),0.).a;
      c += vec3f(.88,.332,.085)*glare*(.21*patches*l+goldenRim*.6);
    }
    // Backlit glass and the bakery's hearth.
    let window = (uv-vec2f(.5617,.575))*vec2f(84.,39.);
    let glass = (1.-smoothstep(.81,1.,dot(window,window)))*(1.-smoothstep(.581,.589,uv.y));
    let oven = (uv-vec2f(.537,.731))*vec2f(26.,23.);
    let loft = uv-vec2f(.4306,.425);
    let attic = max(abs(loft.x+.134*loft.y)*108.,abs(loft.y+.397*loft.x)*56.);
    let pane = max(glass,1.-smoothstep(.91,1.,attic));
    let hot = exp(-dot(oven,oven)*1.9);
    c += vec3f(1.57,.769,.189)*(pane*smoothstep(.156,.416,l)+hot*(.13+l));
    let porch = (uv-vec2f(.6867,.6084))*vec2f(1.78,1.);
    c += vec3f(1.76,.878,.222)*(1.-smoothstep(.003,.005,length(porch))+.37*exp(-length(porch)*53.));
    if (m==52u || m==5u) {c += vec3f(1.5,.86,.2)*l;}
  } else {
    c += vec3f(.25,.221,.154)*glare;
  }
  // Negative coverage marks the out-of-focus foreground cards in the HDR target.
  return vec4f(c,select(1.,-1.,foreground));
}
