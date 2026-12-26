import {useLayoutEffect,useMemo,useRef,type RefObject} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {DirectionalLight,MathUtils,Spherical,Vector3} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {Stars} from '../engine/Stars'
import {settings} from '../engine/catalog'
import {World,Rings} from './Bodies'
import {planets} from './system'
import {profiles} from './profiles'

type Props={
  index:number,quiet:boolean,spin:boolean,ready:()=>void,lost:()=>void
  markers:RefObject<HTMLDivElement|null>
  command:RefObject<(action:string,site?:number)=>void>
}

// The map seam is on -X. Three's azimuth starts at +Z.
function direction(lat:number,lon:number,radius:number){
  return new Spherical(radius,MathUtils.degToRad(90-lat),MathUtils.degToRad(90+lon))
}

function Lens({index,quiet,spin,markers,command,lost}:Props){
  const {camera,gl,size,invalidate}=useThree()
  const sites=profiles[planets[index].name].sites
  const points=useMemo(()=>sites.map(s=>new Vector3().setFromSpherical(direction(s.lat,s.lon,1))),[sites])
  const controls=useRef<OrbitControls|null>(null)
  const light=useRef<DirectionalLight>(null)
  const flight=useRef<{from:Spherical,to:Spherical,t:number}|null>(null)
  const fit=Math.max(1,size.height/size.width*(index===5?1.94:1))
  useLayoutEffect(()=>{
    const orbit=new OrbitControls(camera,gl.domElement)
    controls.current=orbit
    orbit.enablePan=false
    orbit.minDistance=1.42
    orbit.maxDistance=12*fit
    orbit.autoRotateSpeed=.6
    const redraw=()=>invalidate()
    const stop=()=>{flight.current=null}
    orbit.addEventListener('change',redraw)
    orbit.addEventListener('start',stop)
    gl.domElement.addEventListener('webglcontextlost',lost)
    const [a,b]=sites
    const home=direction(index===5?23:(a.lat+b.lat)/2,(a.lon+b.lon)/2,3.95*fit)
    function travel(to:Spherical){
      const from=new Spherical().setFromVector3(camera.position)
      const delta=to.theta-from.theta
      to.theta=from.theta+Math.atan2(Math.sin(delta),Math.cos(delta))
      flight.current={from,to,t:0}
      invalidate()
    }
    camera.position.setFromSpherical(new Spherical(home.radius*1.55,home.phi,home.theta-.52))
    travel(home.clone())
    command.current=(action,site=0)=>{
      stop()
      const pose=new Spherical().setFromVector3(camera.position)
      if(action==='focus')travel(direction(sites[site].lat,sites[site].lon,1.88))
      else if(action==='reset')travel(home.clone())
      else{
        if(action==='left')pose.theta-=.17
        if(action==='right')pose.theta+=.17
        if(action==='up')pose.phi-=.15
        if(action==='down')pose.phi+=.15
        if(action==='near')pose.radius*=.82
        if(action==='far')pose.radius/=.82
        camera.position.setFromSpherical(pose.makeSafe())
        orbit.update()
        invalidate()
      }
    }
    return ()=>{
      orbit.removeEventListener('change',redraw)
      orbit.removeEventListener('start',stop)
      gl.domElement.removeEventListener('webglcontextlost',lost)
      orbit.dispose()
    }
  },[camera,command,fit,gl,index,invalidate,lost,sites])
  // Changing a frame callback alone does not wake a demand-driven canvas.
  useLayoutEffect(()=>{invalidate()},[spin,quiet,invalidate])
  const projected=useMemo(()=>new Vector3(),[])
  useFrame((_,dt)=>{
    const move=flight.current
    if(move){
      move.t=quiet?1:Math.min(1,move.t+Math.min(dt,.08)/1.35)
      const k=MathUtils.smootherstep(move.t,0,1)
      const {from,to}=move
      camera.position.setFromSphericalCoords(
        MathUtils.lerp(from.radius,to.radius,k),MathUtils.lerp(from.phi,to.phi,k),MathUtils.lerp(from.theta,to.theta,k))
      if(move.t===1)flight.current=null
    }
    const orbit=controls.current!
    orbit.autoRotate=spin&&!move
    orbit.update(Math.min(dt,.08))
    camera.updateMatrixWorld()
    light.current!.position.set(-.85,.68,.8).applyQuaternion(camera.quaternion)
    points.forEach((point,i)=>{
      const node=markers.current?.children[i] as HTMLElement|undefined
      if(!node)return
      projected.copy(point).project(camera)
      const x=(1+projected.x)*size.width/2
      const y=(1-projected.y)*size.height/2
      node.hidden=point.dot(camera.position)<=1||x<22||x>size.width-22||y<22||y>size.height-22
      if(!node.hidden)node.style.transform='translate('+(x-22)+'px,'+(y-22)+'px)'
    })
    gl.domElement.dataset.pose=camera.position.toArray().map(v=>v.toFixed(3)).join(',')
    gl.domElement.dataset.view=flight.current?'flight':'ready'
    if(spin||flight.current)invalidate()
  })
  return <>
    <Stars count={settings.Medium.stars}/>
    <ambientLight intensity={.42}/>
    <directionalLight ref={light} intensity={3.4}/>
    <World detail planet={planets[index]} index={index} segments={settings.High.segments}/>
    {index===5&&<Rings aligned/>}
  </>
}

export default function Globe(props:Props){
  return <Canvas frameloop="demand" camera={{position:[0,0,7],fov:36,near:.02,far:120}}
    dpr={Math.min(devicePixelRatio,1.5)} gl={{antialias:true,alpha:true}} onCreated={props.ready}>
    <Lens {...props}/>
  </Canvas>
}
