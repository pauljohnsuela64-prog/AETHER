import {Canvas, useThree} from '@react-three/fiber'
import {useEffect, useState} from 'react'
import {Planet} from '../engine/Planet'

const light={angle:30,intensity:69}

function Flight({lost}:{lost:()=>void}){
  const {camera,gl,invalidate}=useThree()
  useEffect(()=>{
    const canvas=gl.domElement
    const move=()=>{
      const progress=Math.min(1,Math.max(0,scrollY/innerHeight))
      const distance=5.2+progress*1.55
      if(camera.position.z===distance)return
      camera.position.z=distance
      invalidate()
    }
    const point=(event:PointerEvent)=>{
      if(event.pointerType!=='mouse'||scrollY>innerHeight*2)return
      camera.position.x=(event.clientX/innerWidth-.5)*.09
      camera.position.y=(.5-event.clientY/innerHeight)*.06
      invalidate()
    }
    move()
    addEventListener('scroll',move)
    addEventListener('resize',move)
    addEventListener('pointermove',point)
    canvas.addEventListener('webglcontextlost',lost)
    return ()=>{
      removeEventListener('scroll',move)
      removeEventListener('resize',move)
      removeEventListener('pointermove',point)
      canvas.removeEventListener('webglcontextlost',lost)
    }
  },[camera,gl,invalidate,lost])
  return <Planet body="Saturn" tier="High" light={light} moving={false}/>
}

export default function Orbit(){
  const [failed,fail]=useState(false)
  if(failed)return null
  return <Canvas camera={{position:[0,0,5.2],fov:32}} dpr={[1,1.25]} frameloop="demand"
    gl={{antialias:true,alpha:true}}>
    <Flight lost={()=>fail(true)}/>
  </Canvas>
}
