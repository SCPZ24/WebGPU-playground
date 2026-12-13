// Orthographic slices of a distant cloud bank. X,Y are angular coordinates
// in radians. Bake once in world space rather than raymarching every frame.
@group(0) @binding(0) var volume: texture_3d<f32>;
@group(0) @binding(1) var wrap: sampler;
@group(0) @binding(2) var skyMap: texture_storage_2d<rgba8unorm,write>;
fn v(p:vec3f)->f32 {return textureSampleLevel(volume, wrap, p/64.,0.).x - .5;}
fn puff(p:vec3f, center:vec3f, r:f32)->f32 {return r-length(p-center);}
fn shape(p:vec3f)->f32 {
  var d = .053-length(p.yz-vec2f(.008,0.));
  d = max(d,puff(p,vec3f(-.80,.055,-.01),.098));
  d = max(d,puff(p,vec3f(-.68,.088,.04),.087));
  d = max(d,puff(p,vec3f(-.565,.12,-.024),.14));
  d = max(d,puff(p,vec3f(-.6,.226,-.054),.081));
  d = max(d,puff(p,vec3f(-.55,.25,-.047),.092));
  d = max(d,puff(p,vec3f(-.525,.181,.066),.082));
  d = max(d,puff(p,vec3f(-.45,.095,.06),.092));
  d = max(d,puff(p,vec3f(-.394,.114,-.014),.066));
  d = max(d,puff(p,vec3f(-.304,.074,-.034),.063));
  d = max(d,puff(p,vec3f(-.216,.048,.042),.038));
  d = max(d,puff(p,vec3f(-.005,.05,.02),.07));
  d = max(d,puff(p,vec3f(.196,.096,-.07),.17));
  d = max(d,puff(p,vec3f(.285,.23,.023),.125));
  d = max(d,puff(p,vec3f(.42,.108,-.05),.13));
  return d;
}
fn field(p:vec3f)->f32 {
  let q = p*19.;
  return shape(p) + .088*(v(q)+.5*v(q*2.21)+.27*v(q*4.4)+.14*v(q*9.1)+.07*v(q*18.7)+.035*v(q*39.));
}
@compute @workgroup_size(8,8) fn bake(@builtin(global_invocation_id) tid:vec3u) {
  let xy = (vec2f(tid.xy)+.5)/vec2f(textureDimensions(skyMap))*vec2f(2.,.8)-vec2f(1.15,.12);
  let sun = normalize(vec3f(-.8,1.,-.38));
  var c = vec3f(0.);
  var alpha = 0.;
  let jitter = fract(52.982*fract(dot(vec2f(tid.xy),vec2f(.06711,.00583))));
  var z = .21+jitter*.002;
  if (xy.y<.44) {
    for(var j=0;j<94;j++) {
      let p = vec3f(xy,z);
      let outer = shape(p);
      if (outer < -.07) {z -= max(.013, -outer-.046);}
      else {
        let d = field(p);
        if (d>0.) {
          let rim = clamp((d-field(p+sun*.007))/.012,0.,1.);
          let soft = clamp((d-field(p+sun*.032))/.045,0.,1.);
          let occlusion = smoothstep(-.032,.043,field(p+sun*.077));
          let l = clamp(.28*rim + .47*soft + .54*(1.-occlusion) - .095 + xy.y*.33,0.,1.);
          var tint = mix(vec3f(.42,.59,.92),vec3f(.74,.84,1.),smoothstep(0.,.55,l));
          tint = mix(tint,vec3f(.95,.966,1.),smoothstep(.41,.73,l));
          tint = mix(tint,vec3f(1.,.989,.96),smoothstep(.74,.92,l));
          tint = mix(tint,vec3f(.9,.97,1.),.64*(1.-smoothstep(-.01,.13,xy.y)));
          let a = smoothstep(0.,.009,d)*(1.-alpha);
          c += tint*a;
          alpha += a;
        }
        z -= clamp(-d*.48,.0024,.016);
      }
      if (z < -.24 || alpha > .997) {break;}
    }
  }
  textureStore(skyMap,tid.xy,vec4f(c,alpha));
}
