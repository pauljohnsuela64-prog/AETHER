import {useLayoutEffect,useMemo,useRef,type RefObject} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {AdditiveBlending,BufferAttribute,BufferGeometry,Color,Group,Line,LineBasicMaterial,Spherical,Vector3} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {Stars} from '../engine/Stars'
import {advance,samples,type Body,type Lab} from './model'

type Props={
  lab:Lab,selected?:Body,tracking:boolean,playing:boolean,speed:number,fit:number,
  command:RefObject<(key:string)=>void>,pick:(b:Body)=>void,refresh:()=>void,lost:()=>void
}

export function Orb({b,active,pick}:{b:Body,active:boolean,pick:Props['pick']}){
  const ref=useRef<Group>(null)
  const glow=useRef<Group>(null)
  const path=useMemo(()=>{
    const geometry=new BufferGeometry()
    geometry.setAttribute('position',new BufferAttribute(b.trail,3))
    const line=new Line(geometry,new LineBasicMaterial({color:b.color,transparent:true,opacity:.57}))
    line.frustumCulled=false
    return line
  },[b])
  useLayoutEffect(()=>()=>{path.geometry.dispose();path.material.dispose()},[path])
  useFrame(({camera})=>{
    ref.current?.position.fromArray(b.p)
    glow.current?.quaternion.copy(camera.quaternion)
    path.geometry.setDrawRange(b.head+samples-b.count,b.count)
    path.geometry.attributes.position.needsUpdate=true
  })
  const star=b.mass>=3
  return <>
    <primitive object={path}/>
    <group ref={ref} scale={b.radius}>
      <mesh onClick={e=>{if(e.delta<5){e.stopPropagation();pick(b)}}}>
        <sphereGeometry args={[1,48,32]}/>
        <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={star?1.6:.09} roughness={.68}/>
      </mesh>
      <group ref={glow}>
        <mesh>
          <planeGeometry args={[10,10]}/>
          <shaderMaterial transparent depthWrite={false} blending={AdditiveBlending}
            uniforms={{tint:{value:new Color(b.color)},strength:{value:star?1.4:.36}}}
            vertexShader={`varying vec2 coord;
              void main(){coord=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
            fragmentShader={`varying vec2 coord;uniform vec3 tint;uniform float strength;
              void main(){float r=length(coord);
              gl_FragColor=vec4(tint,strength*exp(-11.*r)*(1.-smoothstep(.35,.5,r)));}`}/>
        </mesh>
        {active&&<mesh>
          <ringGeometry args={[1.45,1.49,96]}/>
          <meshBasicMaterial color="#f0f3f8" transparent opacity={.85}/>
        </mesh>}
      </group>
    </group>
  </>
}

function World({lab,selected,tracking,playing,speed,command,pick,refresh,lost,fit}:Props){
  const {camera,gl,invalidate,size}=useThree()
  const orbit=useRef<OrbitControls|null>(null)
  const target=useMemo(()=>new Vector3(),[])
  const last=useRef(0)
  const refreshTime=useRef(0)
  const distance=fit*Math.max(.77,size.height/size.width)
  useLayoutEffect(()=>{
    const controls=new OrbitControls(camera,gl.domElement)
    orbit.current=controls
    controls.enablePan=false
    controls.minDistance=.35
    controls.maxDistance=500
    const draw=()=>invalidate()
    controls.addEventListener('change',draw)
    gl.domElement.addEventListener('webglcontextlost',lost)
    command.current=key=>{
      const pose=new Spherical().setFromVector3(camera.position.sub(controls.target))
      if(key==='ArrowLeft')pose.theta-=.18
      if(key==='ArrowRight')pose.theta+=.18
      if(key==='ArrowUp')pose.phi-=.18
      if(key==='ArrowDown')pose.phi+=.18
      if(key==='+')pose.radius*=.8
      if(key==='-')pose.radius/=.8
      if(key==='Home')pose.set(distance,.94,.15)
      camera.position.setFromSpherical(pose.makeSafe()).add(controls.target)
      controls.update()
      draw()
    }
    command.current('Home')
    return ()=>{
      controls.removeEventListener('change',draw)
      controls.dispose()
      gl.domElement.removeEventListener('webglcontextlost',lost)
    }
  },[lab,camera,gl,distance,invalidate,command,lost])
  useLayoutEffect(()=>{last.current=0;invalidate()},[playing,speed,invalidate,lab])
  useLayoutEffect(()=>{invalidate()})
  useFrame(()=>{
    const now=performance.now()
    if(playing){
      const before=lab.bodies.length
      if(last.current)advance(lab,(now-last.current)*speed/1000)
      last.current=now
      if(before!==lab.bodies.length||now-refreshTime.current>=100){
        refreshTime.current=now
        refresh()
      }
      invalidate()
    }
    const controls=orbit.current
    if(controls){
      if(tracking&&selected)target.fromArray(selected.p)
      else target.set(0,0,0)
      camera.position.sub(controls.target).add(target)
      controls.target.copy(target)
      controls.update()
      gl.domElement.dataset.pose=camera.position.toArray().join(',')
    }
  },-1)
  return <>
    <Stars count={4500}/>
    <ambientLight intensity={.46}/>
    <directionalLight position={[-4,5,3]} intensity={3}/>
    {lab.bodies.map(b=><Orb key={b.id} b={b} active={selected===b} pick={pick}/>)}
  </>
}

export default function Scene(props:Props){
  return <Canvas frameloop="demand" dpr={[1,1.35]} camera={{fov:42,near:.01,far:1000}}>
    <World {...props}/>
  </Canvas>
}
