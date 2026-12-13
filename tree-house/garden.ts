// Small folded brush strokes. Use the model's own tree strokes as branch tips,
// then add tufts of grass and hanging ivy along the lip of the island.
export function garden(device: GPUDevice, house: Float32Array, buds: number[]) {
  let seed = 715
  function rand() { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296 }
  const scatter = () => rand()*2-1
  const storage = new ArrayBuffer(20*4*100000)
  const pos = new Float32Array(storage), data = new Uint8Array(storage)
  const index = new Uint32Array(6*100000)
  let n=0
  // Material 20: leaf, 21: petal, 22: blade. R, G, B are independent
  // variation, position along stroke and local exposure inside the tuft.
  function stroke(x:number,y:number,z:number,dx:number,dy:number,dz:number,width:number,shade:number,id=20,tint=rand()) {
    const a=rand()*6.283, w=width*Math.cos(a), h=width*scatter(), d=width*Math.sin(a)
    const nx=dy*d-dz*h, ny=dz*w-dx*d, nz=dx*h-dy*w
    const normal=127/Math.max(.000001,Math.hypot(nx,ny,nz))
    const start=n*4
    for (let j=0; j<4; j++) {
      const k=(start+j)*5, side=[0,1,0,-1][j], t=[0,.45,1,.43][j]
      pos[k]=x+t*dx+w*side; pos[k+1]=y+t*dy+h*side; pos[k+2]=z+t*dz+d*side
      data[k*4+12]=Math.round(normal*nx); data[k*4+13]=Math.round(normal*ny); data[k*4+14]=Math.round(normal*nz)
      data[k*4+16]=tint*255; data[k*4+17]=255*t; data[k*4+18]=Math.max(0,Math.min(255,shade*255)); data[k*4+19]=id
    }
    for (let j=0; j<6; j++) index[6*n+j]=start+[0,1,2,2,3,0][j]
    n++
  }
  function tuft(x:number,y:number,z:number,r:number,count:number) {
    const light=rand()
    for (let i=0; i<count; i++) {
      const a=rand()*6.28, dist=rand(), h=scatter(), dx=Math.cos(a)*dist, dz=Math.sin(a)*dist
      const l=r*(.44+rand()*.63)
      stroke(x+r*dx,y+r*h*.58,z+r*dz,l*dx,l*(h*.6+.25),l*dz,l*(.16+rand()*.2),light*.44+.31+.26*h)
    }
  }
  for (const k of buds) {
    const x=house[k], y=house[k+1], z=house[k+2]
    tuft(x,y,z,.022+rand()*.045,16)
  }
  function ivy(x:number,y:number,z:number,len:number) {
    const phase=rand()*6.28
    for (let t=0; t<len; t+=.013) {
      const dx=.012*Math.sin(phase+t*33)+.024*t, dz=.015*Math.cos(phase+t*23)
      const size=.016+.044*(1-t/len)
      stroke(x+dx,y-t,z+dz,0,-.025,0,.004,.14)
      for (let i=0; i<3; i++) {
        stroke(x+dx,y-t,z+dz,size*scatter(),-size*rand(),size*scatter(),size*.27,rand()*.8)
      }
    }
  }
  function edge(x:number,z:number,x2:number,z2:number) {
    const length=Math.hypot(x2-x,z2-z)
    for (let j=0; j<length*108; j++) {
      const t=rand(), px=x+(x2-x)*t+.052*scatter(), pz=z+(z2-z)*t+.052*scatter()
      const size=.84+.15*Math.sin(19.*px+10.*pz)+.19*Math.sin(14.*pz)
      const h=(.034+rand()*.094)*size, tint=rand()
      tuft(px,.001,pz,(.031+rand()*.041)*size,14)
      for (let i=0; i<8; i++) {
        stroke(px,0,pz,.046*scatter(),h*(.6+.48*rand()),.056*scatter(),.005+rand()*.005,rand(),22)
      }
      if (rand()<.29) {
        stroke(px,0,pz,.01,h,0,.004,.45,22)
        for (let i=0; i<5; i++) stroke(px+.01,h,pz,.019*Math.cos(i*1.26),rand()*.022,.019*Math.sin(i*1.26),.009,.8,21,tint)
      }
      if (rand()<.152) ivy(px,.02,pz,.05+rand()**3*.51)
    }
  }
  edge(-.56,1.01,.44,1.02); edge(.44,1.02,.82,.88); edge(.82,.88,1.017,.28)
  edge(1.017,.28,1.06,.126); edge(1.06,-.37,.98,-.71); edge(.98,-.71,.49,-.89)
  edge(.49,-.89,-.56,-.93); edge(-.56,-.93,-.71,.87)
  for (let j=0;j<83;j++) {
    const a=rand()*6.28, k=rand(), r=.51-.3*k
    const x=.115+r*Math.cos(a), y=-.19-.78*k, z=.08+r*Math.sin(a)
    tuft(x,y,z,.092,24); ivy(x,y,z,rand()*.35)
  }
  // Two strings of fairy lights: one under the eaves and one tied to the tree.
  function festoon(a:number[],b:number[],sag:number) {
    let [x,y,z]=a
    for (let i=1;i<=80;i++) {
      const t=i/80
      const q=a.map((v,j)=>v+(b[j]-v)*t)
      q[1]-=4*t*(1-t)*sag
      stroke(x,y,z,(q[0]-x)*1.6,(q[1]-y)*1.6,(q[2]-z)*1.6,.0024,0,16)
      ;[x,y,z]=q
      if(i%8===4) {
        for(let j=0;j<4;j++) stroke(x,y,z,0,-.021,0,.009,.5,17)
      }
    }
  }
  festoon([.735,.452,.093],[.736,.453,-.572],.058)
  festoon([.665,.65,.783],[.21,.556,1.14],.145)
  const vb=device.createBuffer({size:n*80,usage:GPUBufferUsage.VERTEX,mappedAtCreation:true})
  const ib=device.createBuffer({size:n*24,usage:GPUBufferUsage.INDEX,mappedAtCreation:true})
  new Uint8Array(vb.getMappedRange()).set(data.subarray(0,n*80))
  new Uint32Array(ib.getMappedRange()).set(index.subarray(0,n*6))
  vb.unmap(); ib.unmap()
  return (pass: GPURenderPassEncoder) => {
    pass.setVertexBuffer(0,vb); pass.setIndexBuffer(ib,'uint32'); pass.drawIndexed(n*6)
  }
}
