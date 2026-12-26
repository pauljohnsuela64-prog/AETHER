import {useMemo} from 'react'
import {AdditiveBlending,Color} from 'three'
import type {Destination} from './catalog'

const vertex=`
attribute float radius;
attribute vec3 tint;
varying vec3 light;
void main(){
  light=tint;
  vec4 p=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*p;
  gl_PointSize=clamp(radius*scale/max(.2,-p.z),1.2,210.);
}`
const fragment=`
varying vec3 light;
void main(){
  vec2 p=abs(gl_PointCoord-.5)*2.;
  float r=length(p);
  float flare=exp(-min(p.x,p.y)*80.)*max(0.,1.-r)*.13;
  float glow=exp(-r*r*11.)*.16+exp(-r*8.)*.82+exp(-r*r*320.)*1.4;
  gl_FragColor=vec4(light*(glow+flare)*smoothstep(0.,.5,1.-r),1.);
}`

function makeField(entry:Destination){
  const galaxy=entry.category==='Galaxies'
  const open=entry.slug==='pleiades'
  const double=entry.slug==='whirlpool'
  const count=galaxy?48000:open?1100:24000
  const positions=new Float32Array(count*3)
  const colors=new Float32Array(count*3)
  const radii=new Float32Array(count)
  let seed=double?1337:725
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const jitter=()=>random()+random()+random()-1.5
  const blue=new Color(.26,.55,1.2),gold=new Color(1,.58,.26),white=new Color(.92,.92,1)
  const tint=new Color()
  for(let i=0;i<count;i++){
    const angle=random()*Math.PI*2
    let x,y,z,size,power
    if(galaxy){
      const satellite=double&&i%15===0
      const core=satellite||random()<.19
      const r=core?.44*Math.pow(random(),1.55):.1+random()*1.55
      const spread=double?.28:.47
      const a=core?angle:(i%2)*Math.PI+Math.log(1+r*2)*3.75+jitter()*spread+(random()<.28?angle:0)
      const density=1-.75*Math.pow(r/1.7,3)
      x=Math.cos(a)*r+(satellite?1.27:0)
      y=jitter()*(core?.24:.074)+(satellite?.09:0)
      z=Math.sin(a)*r-(satellite?.96:0)
      tint.copy(gold).lerp(blue,Math.min(1,r*1.2)).lerp(white,random()*.48)
      if(!core&&random()<.045)tint.setRGB(1,.16,.32)
      size=17+random()*33
      power=(core?.12:.31)*density
      if(random()<.025){size*=1.45;power*=5}
    }else{
      const r=(open?1.38:1.66)*Math.pow(random(),open?.52:1.52)
      y=r*(random()*2-1)
      const horizontal=Math.sqrt(r*r-y*y)
      x=horizontal*Math.cos(angle)
      z=horizontal*Math.sin(angle)
      tint.copy(white).lerp(open||random()<.35?blue:gold,random()*.9)
      size=8+random()*19
      power=.38+random()*.85
      if(open&&i<9){
        x=jitter()*1.25;y=jitter()*1.1;z=jitter()*.6
        size=300+random()*190;power=3.4;tint.copy(blue)
      }else if(random()<.018){size*=2.7;power*=2}
    }
    positions.set([x,y,z],i*3)
    tint.multiplyScalar(power).toArray(colors,i*3)
    radii[i]=size
  }
  return {positions,colors,radii}
}

export function Field({entry,scale}:{entry:Destination,scale:number}){
  const {positions,colors,radii}=useMemo(()=>makeField(entry),[entry])
  const uniforms=useMemo(()=>({scale:{value:scale}}),[scale])
  return <points>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[positions,3]}/>
      <bufferAttribute attach="attributes-tint" args={[colors,3]}/>
      <bufferAttribute attach="attributes-radius" args={[radii,1]}/>
    </bufferGeometry>
    <shaderMaterial vertexShader={'uniform float scale;'+vertex} fragmentShader={fragment}
      uniforms={uniforms} transparent depthWrite={false} blending={AdditiveBlending}/>
  </points>
}
