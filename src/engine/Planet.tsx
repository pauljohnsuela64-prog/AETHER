import {useMemo, useRef, useLayoutEffect} from 'react'
import {useFrame,useThree} from '@react-three/fiber'
import {AdditiveBlending, BackSide, Color, DoubleSide, Euler, Group, Vector3} from 'three'
import {scenes, settings, type Body, type Tier} from './catalog'
import {useMaps} from './assets'
import * as shaders from './shaders'

export type Lighting={angle:number, intensity:number}
export function Planet({body,tier,light,moving}:{body:Body,tier:Tier,light:Lighting,moving:boolean}){
  const definition=scenes[body]
  const {segments}=settings[tier]
  const maps=useMaps(body)
  const globe=useRef<Group>(null)
  const weather=useRef<Group>(null)
  const tilt=useMemo(()=>new Euler(.24,0,definition.tilt),[definition])
  const uniforms=useMemo(()=>{
    const azimuth=(light.angle-50)*Math.PI/50
    return {
      sun:{value:new Vector3(Math.sin(azimuth),.32,Math.cos(azimuth)).normalize()},
      power:{value:light.intensity/55},
      axis:{value:new Vector3(0,1,0).applyEuler(tilt)},
      tint:{value:new Color(definition.tint)},
      kind:{value:body==='Earth'?0:body==='Mars'?1:2},
      dayMap:{value:maps[0]},cloudMap:{value:maps[1]??null},
      nightMap:{value:maps[2]??null},hasNight:{value:!!maps[2]},
    }
  },[maps,light,definition,tilt,body])
  const material={vertexShader:shaders.vertex,uniforms}
  const gl=useThree(state=>state.gl)
  useLayoutEffect(()=>{
    gl.domElement.dataset.stage=maps.length===definition.maps.length?'ready':maps.length?'surface':'loading'
  },[maps,definition,gl])
  useFrame((_,dt)=>{
    if(!moving) return
    const delta=Math.min(dt,.08)*definition.spin
    if(globe.current) globe.current.rotation.y+=delta
    if(weather.current) weather.current.rotation.y+=delta*1.23
  })
  if(!maps.length) return <mesh><sphereGeometry args={[1,32,24]}/><meshBasicMaterial color="#162030"/></mesh>
  return <group rotation={tilt}>
    <group ref={globe} rotation-y={-1.97}>
      <mesh>
        <sphereGeometry args={[1,segments,segments/2]}/>
        <shaderMaterial {...material} fragmentShader={shaders.surface}/>
      </mesh>
    </group>
    {maps[1] && <group ref={weather} rotation-y={-1.97}>
      <mesh scale={1.009} renderOrder={1}>
        <sphereGeometry args={[1,segments,segments/2]}/>
        <shaderMaterial {...material} fragmentShader={shaders.clouds} transparent depthWrite={false}/>
      </mesh>
    </group>}
    <mesh scale={1.043} renderOrder={2}>
      <sphereGeometry args={[1,segments,segments/2]}/>
      <shaderMaterial {...material} fragmentShader={shaders.halo} transparent depthWrite={false}
        side={BackSide} blending={AdditiveBlending}/>
    </mesh>
    {definition.rings && <mesh rotation-x={-Math.PI/2} renderOrder={3}>
      <ringGeometry args={[1.18,2.23,segments*2]}/>
      <shaderMaterial {...material} fragmentShader={shaders.rings} side={DoubleSide} transparent depthWrite={false}/>
    </mesh>}
  </group>
}
