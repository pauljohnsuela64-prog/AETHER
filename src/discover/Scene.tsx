import {useLayoutEffect,useMemo,useRef,type RefObject} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Group,MathUtils,ShaderMaterial,Spherical} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {Stars} from '../engine/Stars'
import {settings} from '../engine/catalog'
import type {Destination} from './catalog'
import {Field} from './Field'
import {vertex,blackHole,nebula} from './shaders'

type Props={
  entry:Destination,quiet:boolean,playing:boolean,stars:boolean,lens:boolean
  command:RefObject<(action:string)=>void>,lost:()=>void,loaded:()=>void
}
type Flight={from:Spherical,to:Spherical,t:number}

function Telescope({entry,playing,quiet,stars,lens,command,lost}:Props){
  const {camera,gl,size,invalidate}=useThree()
  const material=useRef<ShaderMaterial>(null)
  const object=useRef<Group>(null)
  const flight=useRef<Flight|null>(null)
  const controls=useRef<OrbitControls|null>(null)
  const hole=entry.category==='Black holes'
  const field=entry.category==='Galaxies'||entry.category==='Star clusters'
  const fit=Math.max(1,size.height/size.width)
  const uniforms=useMemo(()=>({
    elapsed:{value:0},alternate:{value:entry.slug==='m87'||entry.slug==='eagle'},lens:{value:true},
  }),[entry])
  useLayoutEffect(()=>{
    const orbit=new OrbitControls(camera,gl.domElement)
    controls.current=orbit
    orbit.enablePan=false
    orbit.minDistance=2.75
    orbit.maxDistance=13*fit
    orbit.minPolarAngle=.04
    orbit.maxPolarAngle=Math.PI-.04
    const draw=()=>{
      gl.domElement.dataset.pose=camera.position.toArray().map(v=>v.toFixed(3)).join(',')
      invalidate()
    }
    const stop=()=>{flight.current=null}
    orbit.addEventListener('change',draw)
    orbit.addEventListener('start',stop)
    gl.domElement.addEventListener('webglcontextlost',lost)
    const angle=entry.slug==='andromeda'?1.12:entry.slug==='whirlpool'?.43:
      hole?(entry.slug==='m87'?1.22:1.41):Math.PI/2
    const home=new Spherical((hole?5.15:5.7)*fit,angle,0)
    function fly(to:Spherical){
      flight.current={from:new Spherical().setFromVector3(camera.position),to,t:0}
      invalidate()
    }
    camera.position.setFromSphericalCoords(home.radius*1.6,angle+.12,-.75)
    fly(home)
    command.current=action=>{
      stop()
      const pose=new Spherical().setFromVector3(camera.position)
      if(action==='reset')fly(home)
      else if(action==='focus')fly(new Spherical(3.2*fit,angle-.21,.48))
      else{
        if(action==='left')pose.theta-=.2
        if(action==='right')pose.theta+=.2
        if(action==='up')pose.phi-=.15
        if(action==='down')pose.phi+=.15
        if(action==='near')pose.radius*=.83
        if(action==='far')pose.radius/=.83
        camera.position.setFromSpherical(pose.makeSafe())
        orbit.update()
        invalidate()
      }
    }
    return ()=>{
      orbit.removeEventListener('change',draw)
      orbit.removeEventListener('start',stop)
      gl.domElement.removeEventListener('webglcontextlost',lost)
      orbit.dispose()
    }
  },[camera,gl,invalidate,entry,fit,hole,command,lost])
  useLayoutEffect(()=>{
    invalidate()
  },[invalidate,playing,quiet,stars,lens])
  useFrame((_,dt)=>{
    const step=Math.min(.08,dt)
    const move=flight.current
    if(move){
      move.t=quiet?1:Math.min(1,move.t+step/1.6)
      const k=MathUtils.smootherstep(move.t,0,1)
      const {from,to}=move
      camera.position.setFromSphericalCoords(MathUtils.lerp(from.radius,to.radius,k),
        MathUtils.lerp(from.phi,to.phi,k),MathUtils.lerp(from.theta,to.theta,k))
      controls.current!.update()
      if(move.t===1)flight.current=null
    }
    if(material.current){
      const active=material.current.uniforms
      active.lens.value=lens
      if(playing)active.elapsed.value+=step
    }
    if(playing){
      if(object.current)object.current.rotation.y+=step*.045
    }
    const state=gl.domElement.dataset
    state.elapsed=String(material.current?.uniforms.elapsed.value??0)
    state.spin=String(object.current?.rotation.y??0)
    const view=flight.current?'flight':'ready'
    if(state.view!==view)state.view=view
    if(move||!state.pose)state.pose=camera.position.toArray().map(v=>v.toFixed(3)).join(',')
    if(playing||flight.current)invalidate()
  })
  return <>
    <color attach="background" args={['#040811']}/>
    <group visible={stars}><Stars count={settings.Medium.stars}/></group>
    {field?<group rotation-z={entry.slug==='andromeda'?.35:0}>
      <group ref={object}><Field entry={entry} scale={size.height*gl.getPixelRatio()/500}/></group>
    </group>:<mesh frustumCulled={false} renderOrder={1}>
      <planeGeometry args={[2,2]}/>
      <shaderMaterial ref={material} uniforms={uniforms} vertexShader={vertex}
        fragmentShader={hole?blackHole:nebula} depthTest={false} depthWrite={false} transparent premultipliedAlpha/>
    </mesh>}
  </>
}

export default function Scene(props:Props){
  return <Canvas frameloop="demand" dpr={Math.min(devicePixelRatio,1.35)}
    camera={{position:[0,0,8],fov:40,near:.05,far:150}}
    gl={{alpha:true,antialias:false}} onCreated={props.loaded}>
    <Telescope {...props}/>
  </Canvas>
}
