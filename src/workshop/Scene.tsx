import {useLayoutEffect,useMemo,useRef,type RefObject} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Color,DoubleSide,Group,ShaderMaterial,Spherical,Vector3} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {Stars} from '../engine/Stars'
import {settings} from '../engine/catalog'
import {offset,types,type Planet} from './model'
import {vertex,fragment} from './shaders'

type Props={
  planet:Planet,playing:boolean,command:RefObject<(key:string)=>void>,
  lost:()=>void,loaded:()=>void
}
export function World({planet,playing,command,lost,photoSpin}:Props & {photoSpin?:number}){
  const {gl,camera,size,invalidate}=useThree()
  const world=useRef<Group>(null)
  const body=useRef<ShaderMaterial>(null)
  const belt=useRef<ShaderMaterial>(null)
  const fit=Math.max(1,1.42*size.height/size.width)
  const uniforms=useMemo(()=>{
    const shared={origin:{value:new Vector3()},tint:{value:new Color()},sun:{value:new Vector3()},
      detail:{value:0},water:{value:0},air:{value:0},clouds:{value:0},rings:{value:0},kind:{value:0}}
    return {body:{...shared,ring:{value:false}},belt:{...shared,ring:{value:true}}}
  },[])
  useLayoutEffect(()=>{
    if(photoSpin!==undefined)return
    const orbit=new OrbitControls(camera,gl.domElement)
    orbit.enablePan=false
    orbit.minDistance=2.1
    orbit.maxDistance=12*fit
    const draw=()=>{
      gl.domElement.dataset.pose=camera.position.toArray().join(',')
      invalidate()
    }
    orbit.addEventListener('change',draw)
    gl.domElement.addEventListener('webglcontextlost',lost)
    command.current=key=>{
      const pose=new Spherical().setFromVector3(camera.position)
      if(key==='Home'){
        pose.set(4.15*fit,1.29,0)
        if(world.current)world.current.rotation.y=0
        gl.domElement.dataset.spin='0'
      }
      if(key==='ArrowLeft')pose.theta-=.22
      if(key==='ArrowRight')pose.theta+=.22
      if(key==='ArrowUp')pose.phi-=.16
      if(key==='ArrowDown')pose.phi+=.16
      if(key==='+')pose.radius*=.85
      if(key==='-')pose.radius/=.85
      camera.position.setFromSpherical(pose.makeSafe())
      orbit.update()
      draw()
    }
    command.current('Home')
    return ()=>{
      gl.domElement.removeEventListener('webglcontextlost',lost)
      orbit.removeEventListener('change',draw)
      orbit.dispose()
    }
  },[camera,gl,fit,command,lost,invalidate,photoSpin])
  useLayoutEffect(()=>{
    const u=uniforms.body
    u.origin.value.fromArray(offset(planet.seed))
    u.tint.value.set(planet.color)
    u.kind.value=types.indexOf(planet.type)
    const angle=(planet.light-50)*.043
    u.sun.value.set(Math.sin(angle),.48,Math.cos(angle)).normalize()
    for(const key of ['air','clouds','water','detail','rings'] as const)u[key].value=planet[key]/100
    // Fiber copies scalar uniforms on mount. Update both live materials.
    for(const material of [body.current,belt.current]){
      if(!material)continue
      for(const [key,uniform] of Object.entries(u)){
        if(key!=='ring')material.uniforms[key].value=uniform.value
      }
    }
    invalidate()
  },[planet,uniforms,invalidate,playing])
  useFrame((_,dt)=>{
    if(world.current&&playing&&planet.speed){
      world.current.rotation.y+=Math.min(dt,.05)*planet.speed*.003
      gl.domElement.dataset.spin=String(world.current.rotation.y)
      invalidate()
    }
  })
  return <>
    <color attach="background" args={['#05070d']}/>
    <Stars count={settings.Medium.stars}/>
    <group rotation-z={.28}>
      <group ref={world} rotation-y={photoSpin??0}>
        <mesh>
          <sphereGeometry args={[1,96,64]}/>
          <shaderMaterial ref={body} uniforms={uniforms.body} vertexShader={vertex} fragmentShader={fragment}/>
        </mesh>
      </group>
      <mesh rotation-x={-Math.PI/2} visible={planet.rings>0}>
        <ringGeometry args={[1.18,1.8,192]}/>
        <shaderMaterial ref={belt} uniforms={uniforms.belt} vertexShader={vertex} fragmentShader={fragment}
          side={DoubleSide} transparent depthWrite={false} forceSinglePass/>
      </mesh>
    </group>
  </>
}
export default function Scene(props:Props){
  return <Canvas frameloop="demand" dpr={Math.min(1.35,devicePixelRatio)}
    camera={{position:[0,0,5],fov:38,near:.05,far:150}} onCreated={props.loaded}>
    <World {...props}/>
  </Canvas>
}
