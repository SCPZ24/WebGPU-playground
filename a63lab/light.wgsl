@group(0) @binding(2) var image: texture_2d<f32>;
@group(0) @binding(3) var bloom: texture_2d<f32>;

// 4 bilinear taps integrate a 4 × 4 footprint. Use a soft knee only on the
// first reduction, keeping the glints above display white for the larger halos.
@fragment fn down(@builtin(position) p: vec4f) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(image));
  let uv = p.xy / floor(size*.5);
  var sum = vec3f(0);
  for(var i=0u;i<4u;i++) {
    let delta = vec2f(f32(i&1u),f32(i>>1u))*2.-1.;
    var tap = textureSampleLevel(image,linear,uv+delta/size,0.).rgb;
    if (size.x==frame.size.x){ tap = max(tap-.68,vec3f(0))*smoothstep(.61,1.,lum(tap)); }
    sum += tap;
  }
  return vec4f(sum*.25,1.);
}

fn optics(f: vec2f) -> vec3f {
  let ray = (f-sun())*vec2f(aspect,1.);
  let radius = length(ray);
  let a = atan2(ray.y,ray.x);
  let spokes = pow(abs(sin(a*6.+.31)),59.);
  let glow = vec3f(1.,.808,.585);
  var l = glow*(.43*spokes*exp(-19.*radius)+.198*exp(-4.5*radius));
  l += vec3f(.62,.83,1.)*exp(-abs(ray.y)*325.-abs(ray.x)*5.8)*.46;
  let axis = (.5-sun())*vec2f(aspect,1.);
  let arc = length(ray-axis*1.65);
  l += vec3f(.27,.68,.95)*(.051*(1.-smoothstep(.042,.044,arc))+.057*exp(-abs(arc-.041)*812.));
  l += vec3f(.81,.48,.176)*.13*exp(-length(ray-axis*1.92)*37.);
  let spectrum = vec3f(.291,.285,.28);
  l += vec3f(.075,.065,.09)*exp(-abs(vec3f(radius)-spectrum)*189.)*max(0.,ray.y*2.8);
  // Thin bands of forward scattering in the humid air around the sun.
  let band = noise(vec2f(a*21.,.8+.064*frame.time));
  let beam = .28*noise(vec2f(a*94.,3.))+.72*band;
  l += vec3f(.123,.102,.067)*beam*beam*exp(-radius*1.95)*smoothstep(.02,.16,ray.y);
  return l * mix(vec3f(1.),vec3f(1.48,.645,.239),frame.dusk);
}

@fragment fn finish(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy/frame.size;
  let film = filmCoord(uv);
  var c = textureSampleLevel(image,linear,uv,0.).rgb;
  if (frame.mode==1.) {return vec4f(c,1.);}
  let haze = textureSampleLevel(bloom,linear,uv,1.).rgb*.25 +
             textureSampleLevel(bloom,linear,uv,2.).rgb*.38 +
             textureSampleLevel(bloom,linear,uv,3.).rgb*.55 +
             textureSampleLevel(bloom,linear,uv,4.).rgb*.71;
  c += haze*mix(vec3f(.46,.392,.377),vec3f(.728,.428,.235),frame.dusk)+optics(film);
  let corner = length((uv-.5)*vec2f(1.08,.92));
  c *= 1.038-.197*smoothstep(.26,.78,corner);
  c = max(vec3f(0.),(c-.36)*1.057+.358);
  // Channel-wise film shoulder: keep cloud modelling all the way up to white.
  let top = max(c-.77,vec3f(0));
  c = min(c,vec3f(.77))+.23*(1.-exp(-top/.235));
  c += .008*(hash(pos.xy)-.5);
  return vec4f(c,1.);
}
