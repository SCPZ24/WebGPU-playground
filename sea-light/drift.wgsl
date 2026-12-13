// Camera-facing particles. Their orbits are analytic so pausing or resuming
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
