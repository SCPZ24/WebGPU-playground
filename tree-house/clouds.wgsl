@group(0) @binding(0) var volume: texture_3d<f32>;
@group(0) @binding(1) var wrap: sampler;
@group(0) @binding(2) var skyMap: texture_storage_2d_array<rgba8unorm,write>;

fn noise(p:vec3f) -> f32 {return textureSampleLevel(volume,wrap,p/128.,0.).r-.5;}
fn ball(p:vec3f,x:f32,y:f32,z:f32,r:f32) -> f32 {return r-distance(p,vec3f(x,y,z));}
// A shelf receding towards the horizon, flanked by two columns of cumulus.
// Coordinates are azimuth, elevation, and depth toward the observer.
fn shape(p:vec3f) -> f32 {
  var d=min(min(-.17-.34*(p.z+.18)-p.y,p.z+.33),.31-p.z);
  d=max(d,ball(p,-.46,.012,-.18,.159));
  d=max(d,ball(p,-.373,.081,-.21,.097));
  d=max(d,ball(p,-.309,.034,-.142,.075));
  d=max(d,ball(p,-.26,-.012,-.2,.087));
  d=max(d,ball(p,-.19,-.03,-.16,.06));
  d=max(d,ball(p,-.094,-.056,-.25,.084));
  d=max(d,ball(p,.134,-.05,-.25,.053));
  d=max(d,ball(p,.204,-.053,-.24,.032));
  d=max(d,ball(p,.404,-.106,-.24,.041));
  d=max(d,ball(p,.477,-.079,-.22,.067));
  d=max(d,ball(p,.46,-.012,-.26,.043));
  d=max(d,ball(p,.525,-.045,-.19,.084));
  d=max(d,ball(p,.553,.058,-.195,.096));
  d=max(d,ball(p,.582,.131,-.25,.076));
  d=max(d,ball(p,.724,.05,-.157,.107));
  return d;
}
fn density(p:vec3f) -> f32 {
  let s=smoothstep(-.31,.29,p.z);
  let q=p*vec3f(9.,12.,9.);
  let billow=noise(q)+.49*noise(q*2.04+4.)+.25*noise(q*4.21)+.129*noise(q*8.44+2.)+.065*noise(q*17.2)+.032*noise(q*35.);
  return shape(p)+(.076+.154*s)*billow+.17*s*noise(q*.54);
}
fn illuminate(p:vec3f,d:f32,direction:vec3f) -> vec3f {
  let s=mix(.7,1.7,smoothstep(-.27,.3,p.z));
  let L=normalize(direction)*s;
  let fine=clamp(.5+(d-density(p+.006*L))/(.022*s),0.,1.);
  let broad=clamp(.5+(d-density(p+.021*L))/(.058*s),0.,1.);
  let a=density(p+.048*L);
  let b=density(p+.105*L);
  let c=density(p+.202*L);
  let edge=1.-smoothstep(-.004,.039,a*.72+b*.28);
  let sun=edge*(1.-smoothstep(-.012,.055,b*.56+c*.44));
  let light=clamp(.17*fine+.29*broad+.18*edge+.49*sun-.143-.29*max(0.,p.z+.14),0.,1.);
  return vec3f(light,sun,p.z+.34);
}
@compute @workgroup_size(8,8) fn build(@builtin(global_invocation_id) tid: vec3u) {
  let uv=(vec2f(tid.xy)+.5)/vec2f(textureDimensions(skyMap));
  let xy=vec2f((uv.x-.5)*1.5707963,uv.y-.62);
  var result=vec4f(0.);
  var noon=vec3f(0.);
  if (xy.y<.29) {
    let jitter=fract(52.982*fract(dot(vec2f(tid.xy),vec2f(.06711,.00583))));
    var z=clamp(-xy.y*2.5+.09,-.09,.52)+jitter*.004;
    for (var j=0; j<135; j++) {
      let p=vec3f(xy,z);
      let d=density(p);
      let scale=1.+smoothstep(-.28,.45,z);
      if (d>0.) {
        let weight=smoothstep(0.,.006*scale,d)*(1.-result.a);
        result+=vec4f(illuminate(p,d,vec3f(.32-p.x,.022-.22*p.y,-.208)),1.)*weight;
        noon+=illuminate(p,d,vec3f(.3-p.x,.369-.53*p.y,-.315))*weight;
      }
      z-=clamp(-d*.35,.0016*scale,.016*scale);
      if (z < -.39 || result.a>.995) {break;}
    }
  }
  textureStore(skyMap,tid.xy,0,result);
  textureStore(skyMap,tid.xy,1,vec4f(noon,result.a));
}

// Plan view for steep camera angles. Unlike the skyline this is an unbroken
// deck, traced from above.
fn deck(p: vec3f) -> f32 {
  let q=p*vec3f(32.,32.,29.);
  return -p.z+.075*(.73*noise(q*.51)+noise(q)+.57*noise(q*2.12)+.285*noise(q*4.32)+.144*noise(q*8.56));
}
@compute @workgroup_size(8,8) fn overhead(@builtin(global_invocation_id) tid: vec3u) {
  let uv=(vec2f(tid.xy)+.5)/vec2f(textureDimensions(skyMap));
  var z=.168;
  var b=vec4f(0.);
  var noon=vec3f(0.);
  for(var i=0; i<75; i++) {
    let p=vec3f(uv*1.6,z);
    let d=deck(p);
    if (d>0.) {
      let weight=smoothstep(0.,.008,d)*(1.-b.a);
      b+=vec4f(deckLight(p,d,vec3f(-.96,.3,.14)),1.)*weight;
      noon+=deckLight(p,d,vec3f(-.68,.45,.55))*weight;
    }
    if (b.a>.995) {break;}
    z-=max(.0024,-.275*d);
  }
  textureStore(skyMap,tid.xy,0,b);
  textureStore(skyMap,tid.xy,1,vec4f(noon,b.a));
}
fn deckLight(p:vec3f,d:f32,L:vec3f) -> vec3f {
  let diff=smoothstep(-.024,.032,d-deck(p+L*.022));
  let sun=1.-smoothstep(-.046,.05,deck(p+L*.056));
  let ambient=smoothstep(-.035,.057,p.z);
  let l=clamp(.24*diff+.33*sun+.59*ambient-.136,0.,1.);
  return vec3f(l,sun,.55-.23*ambient);
}
