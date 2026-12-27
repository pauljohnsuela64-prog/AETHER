import {useCallback, useLayoutEffect, useRef, type RefObject} from 'react'
import {useFrame, useThree} from '@react-three/fiber'
import {Spherical} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import type {Body} from './catalog'

export type Action='left'|'right'|'up'|'down'|'near'|'far'|'focus'
export type CameraControl=RefObject<(action:Action)=>void>

export function Camera({body,moving,command}:{body:Body,moving:boolean,command:CameraControl}) {
  const {camera,gl,size,invalidate}=useThree()
  const flight=useRef<{from:Spherical,to:number,progress:number}|null>(null)
  const orbit=useRef<OrbitControls|null>(null)
  // OrbitControls can suppress the last sub-threshold movement of a flight.
  const publish=useCallback(()=>{
    const {x,y,z}=camera.position
    gl.domElement.dataset.pose=[x,y,z].map(n=>n.toFixed(3)).join(',')
    invalidate()
  },[camera,gl,invalidate])
  const animate=useRef(moving)
  useLayoutEffect(()=>{
    animate.current=moving
    if(!moving) flight.current=null
  },[moving])
  useLayoutEffect(()=>{
    const controls=new OrbitControls(camera,gl.domElement)
    controls.enablePan=false
    controls.minDistance=1.45
    controls.maxDistance=25
    orbit.current=controls
    const ratio=Math.min(1,size.width/size.height)
    const compact=innerWidth<=960
    const distance=(body==='Saturn'?(compact?7.2:6.6):(compact?4.65:4.55))/ratio
    const framing=compact ? Math.max(1, 1.45*ratio) : Math.max(1, 1.65/(size.width/size.height),
      body==='Saturn'? 6.1*size.height/((size.width-2*(innerWidth>1240?310+innerWidth*.04:296))*distance):1)
    const cancel=()=>{flight.current=null}
    controls.addEventListener('change',publish)
    controls.addEventListener('start',cancel)
    command.current=action=>{
      const pose=new Spherical().setFromVector3(camera.position)
      cancel()
      if(action==='focus'){
        if(animate.current){
          flight.current={from:pose,to:distance*framing,progress:0}
          return
        }
        pose.set(distance*framing,Math.PI/2,0)
      }
      if(action==='left') pose.theta-=.14
      if(action==='right') pose.theta+=.14
      if(action==='up') pose.phi-=.12
      if(action==='down') pose.phi+=.12
      if(action==='near') pose.radius*=.86
      if(action==='far') pose.radius/=.86
      camera.position.setFromSpherical(pose.makeSafe())
      controls.update()
    }
    command.current('focus')
    publish()
    return ()=>{
      cancel()
      controls.removeEventListener('start',cancel)
      controls.removeEventListener('change',publish)
      controls.dispose()
      orbit.current=null
    }
  },[body,camera,command,gl,publish,size.width,size.height])
  useFrame((_,dt)=>{
    const f=flight.current
    if(f){
      f.progress=Math.min(1,f.progress+Math.min(dt,.06)/1.15)
      const t=f.progress*f.progress*(3-2*f.progress)
      const radius=f.from.radius*(1-t)+f.to*t+.65*Math.sin(t*Math.PI)
      camera.position.setFromSphericalCoords(radius,f.from.phi*(1-t)+Math.PI/2*t,f.from.theta*(1-t))
      orbit.current?.update()
      if(t===1){
        flight.current=null
        publish()
      }
    }
  })
  return null
}
