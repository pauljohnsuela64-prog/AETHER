export const dt=1/512,limit=16,samples=512
const soft=.04
export const names=['Planetary system','Binary stars','Three-body system','Planetary collision','Gravitational flyby','Free sandbox']
export type Body={
  id:number,name:string,color:string,mass:number,radius:number,p:number[],v:number[],
  trail:Float32Array,head:number,count:number
}
export type Lab={bodies:Body[],ticks:number,remainder:number,next:number,event:string}

export function body(id:number,name:string,color:string,mass:number,radius:number,p:number[],v:number[]):Body{
  return {id,name,color,mass,radius,p,v,trail:new Float32Array(samples*6),head:0,count:0}
}
export function valid(b:Body,lab:Lab){
  return (lab.bodies.length<limit||lab.bodies.some(a=>a.id===b.id)) &&
    b.mass>=.001 && b.mass<=100 && b.radius>=.025 && b.radius<=1 &&
    b.p.length===3 && b.v.length===3 && b.p.every(x=>Math.abs(x)<=100) && b.v.every(x=>Math.abs(x)<=20)
}

function record(b:Body,p:ArrayLike<number>){
  // Duplicate the ring so a single contiguous draw range always spans the history.
  b.trail.set(p,b.head*3)
  b.trail.set(p,(b.head+samples)*3)
  b.head=(b.head+1)%samples
  b.count=Math.min(samples,b.count+1)
}

function kick(bs:Body[],h:number){
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){
    const a=bs[i],b=bs[j]
    const x=b.p[0]-a.p[0],y=b.p[1]-a.p[1],z=b.p[2]-a.p[2]
    const r2=x*x+y*y+z*z+soft*soft
    const scale=h/(r2*Math.sqrt(r2))
    for(let k=0;k<3;k++){
      const dv=(b.p[k]-a.p[k])*scale
      a.v[k]+=dv*b.mass
      b.v[k]-=dv*a.mass
    }
  }
}

function merge(lab:Lab):void{
  const bs=lab.bodies
  for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){
    const a=bs[i],b=bs[j]
    if(Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1],a.p[2]-b.p[2])>a.radius+b.radius)continue
    const mass=a.mass+b.mass
    for(let k=0;k<3;k++){
      a.p[k]=(a.mass*a.p[k]+b.mass*b.p[k])/mass
      a.v[k]=(a.mass*a.v[k]+b.mass*b.v[k])/mass
    }
    a.mass=mass
    a.radius=Math.cbrt(a.radius**3+b.radius**3)
    a.count=0
    lab.event=b.name+' merged with '+a.name
    bs.splice(j,1)
    return merge(lab)
  }
}

function integrate(lab:Lab,h:number){
  const bs=lab.bodies
  kick(bs,h/2)
  for(let i=0;i<bs.length;i++)for(let k=0;k<3;k++)bs[i].p[k]+=bs[i].v[k]*h
  if(h>0)merge(lab)
  kick(bs,h/2)
}

export function step(lab:Lab){
  integrate(lab,dt)
  if(++lab.ticks%16===0)for(const b of lab.bodies)record(b,b.p)
}

export function advance(lab:Lab,elapsed:number){
  if(!Number.isFinite(elapsed)||elapsed<=0)return
  lab.remainder+=Math.min(.5,elapsed)
  while(lab.remainder+1e-12>=dt){
    step(lab)
    lab.remainder-=dt
  }
}

export function preset(index:number):Lab{
  const gold='#ffc074',blue='#77caff',pink='#ff9984',mint='#72e2ce'
  const sun=body(1,'Sol',gold,8,.19,[0,0,0],[0,0,0])
  const planet=(id:number,name:string,c:string,r:number,angle:number,size:number)=>{
    const x=Math.cos(angle),z=Math.sin(angle),v=Math.sqrt(8/r)
    return body(id,name,c,.003,size,[r*x,0,r*z],[-z*v,0,x*v])
  }
  const circular=(1+soft*soft/4)**(-.75)
  const bodies=[
    [sun,planet(2,'Cinder',pink,.88,2.8,.065),planet(3,'Azure',blue,1.55,.45,.11),planet(4,'Jade',mint,2.28,4.05,.09),planet(5,'Ochre',gold,3,5.9,.14)],
    [body(1,'Altair',gold,4,.29,[-1,0,0],[0,0,-circular]),body(2,'Vega',blue,4,.24,[1,0,0],[0,0,circular])],
    [body(1,'Aster',gold,1,.12,[-.97000436,0,.24308753],[.466203685,0,.43236573]),
     body(2,'Lyra',pink,1,.12,[.97000436,0,-.24308753],[.466203685,0,.43236573]),
     body(3,'Cygnus',blue,1,.12,[0,0,0],[-.93240737,0,-.86473146])],
    [body(1,'Ember',pink,.65,.26,[-1.4,0,.25],[.38,0,-.04]),body(2,'Ice',blue,.35,.21,[1.4,0,-.25],[-.5,0,.04])],
    [sun,body(2,'Visitor',mint,.01,.09,[-2.8,0,1.9],[3,0,0])],
    [body(1,'Seed',mint,1,.18,[0,0,0],[0,0,0])]
  ][index]
  const lab={bodies,ticks:0,remainder:0,next:bodies.length+1,event:''}
  // Draw a reversible prehistory without changing the initial conditions.
  const past=structuredClone(lab)
  for(let i=0;i<samples;i++){
    for(const b of past.bodies)record(b,b.p)
    for(let n=0;n<16;n++)integrate(past,-dt)
  }
  bodies.forEach((b,i)=>{
    const points=past.bodies[i].trail
    for(let j=samples-1;j>=0;j--)record(b,points.subarray(j*3,j*3+3))
  })
  return lab
}

export function measure({bodies}:Lab){
  let mass=0,energy=0
  const momentum=[0,0,0]
  bodies.forEach((a,i)=>{
    mass+=a.mass
    a.v.forEach((v,k)=>{
      momentum[k]+=a.mass*v
      energy+=.5*a.mass*v*v
    })
    for(let j=0;j<i;j++){
      const b=bodies[j]
      energy-=a.mass*b.mass/Math.hypot(soft,...a.p.map((x,k)=>x-b.p[k]))
    }
  })
  return {mass,energy,momentum}
}
