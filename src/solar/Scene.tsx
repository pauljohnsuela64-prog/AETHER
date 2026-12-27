import {useCallback,useEffect,useLayoutEffect,useMemo,useRef,type RefObject} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Group,MathUtils,Spherical,Vector3} from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {Stars} from '../engine/Stars'
import {settings,type Tier} from '../engine/catalog'
import {World,Rings,Sun} from './Bodies'
import {planets,position,type Action} from './system'

type Props={
  playing:boolean,speed:number,paths:boolean,selected:number,tier:Tier,quiet:boolean
  pick:(index:number)=>void,ready:()=>void,lost:()=>void
  names:RefObject<HTMLDivElement|null>,command:RefObject<(action:Action,index:number)=>void>
}
type Flight={from:Vector3,origin:Vector3,offset:Vector3,time:number,lift:number}

function Track({radius,selected}:{radius:number,selected:boolean}){
  const points=useMemo(()=>{
    const data=new Float32Array(256*3)
    for(let i=0;i<256;i++){
      const phase=i*Math.PI/128
      data[3*i]=radius*Math.cos(phase)
      data[3*i+2]=radius*Math.sin(phase)
    }
    return data
  },[radius])
  return <lineLoop>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[points,3]}/></bufferGeometry>
    <lineBasicMaterial transparent opacity={selected?.9:.42} color={selected?'#e9c083':'#7393b7'}/>
  </lineLoop>
}

function System(props:Props){
  const {camera,gl,size,invalidate}=useThree()
  const {names,command,quiet,playing,paths,speed,selected,tier,pick}=props
  const groups=useRef<Group[]>([])
  const spins=useRef<Group[]>([])
  const orbit=useRef<OrbitControls|null>(null)
  const flight=useRef<Flight|null>(null)
  const follow=useRef(-1)
  const days=useRef(0)
  // Keep the current pivot if a gesture interrupts the approach.
  const stop=useCallback(()=>{
    if(flight.current)follow.current=-1
    flight.current=null
  },[])
  const {stars,segments}=settings[tier]
  const distance=Math.max(25.5,36*size.height/size.width)
  useLayoutEffect(()=>{
    const controls=new OrbitControls(camera,gl.domElement)
    orbit.current=controls
    controls.enablePan=false
    controls.maxDistance=Math.max(65,distance*1.6)
    const redraw=()=>invalidate()
    controls.addEventListener('change',redraw)
    controls.addEventListener('start',stop)
    const lost=props.lost
    gl.domElement.addEventListener('webglcontextlost',lost)
    return ()=>{
      controls.removeEventListener('change',redraw)
      controls.removeEventListener('start',stop)
      gl.domElement.removeEventListener('webglcontextlost',lost)
      controls.dispose()
    }
  },[gl,camera,invalidate,distance,props.lost,stop])

  useLayoutEffect(()=>{
    const controls=orbit.current!
    command.current=(action,index)=>{
      if(action==='focus'||action==='wide'||action==='reset'){
        const close=action==='focus'
        follow.current=close?index:-1
        const p=planets[index]
        controls.minDistance=close?p.radius*2.2:2.6
        if(action==='reset')days.current=0
        const radius=close?p.radius*(index===5?10:6)*Math.max(1,size.height/size.width):distance
        const offset=new Vector3().setFromSphericalCoords(radius,close?1.19:distance>28?.97:1.12,0)
        const end=offset.clone()
        if(close)end.add(groups.current[index].position)
        const travel=camera.position.distanceTo(end)
        flight.current={
          from:camera.position.clone(),origin:controls.target.clone(),offset,
          lift:Math.min(1.5,travel*.07),
          time:quiet||action==='reset'||travel<.001?1:0,
        }
      }else{
        stop()
        const polar=new Spherical().setFromVector3(camera.position.clone().sub(controls.target))
        if(action==='left')polar.theta-=.16
        if(action==='right')polar.theta+=.16
        if(action==='up')polar.phi-=.14
        if(action==='down')polar.phi+=.14
        if(action==='near')polar.radius*=.78
        if(action==='far')polar.radius/=.78
        camera.position.setFromSpherical(polar.makeSafe()).add(controls.target)
        controls.update()
      }
      invalidate()
    }
  },[command,camera,quiet,distance,size.height,size.width,invalidate,props.lost,stop])
  useEffect(()=>{
    command.current('wide',0)
    if(flight.current)flight.current.time=1
  },[command,distance])
  useEffect(()=>{invalidate()},[playing,speed,quiet,invalidate])

  useFrame((_,dt)=>{
    const controls=orbit.current!
    const delta=Math.min(dt,.06)
    if(playing)days.current+=speed*delta
    for(const [i,p] of planets.entries()){
      const group=groups.current[i]
      const [x,z]=position(p,days.current)
      group.position.set(x,0,z)
      spins.current[i].rotation.y=days.current*(i===1||i===6?-.18:.18)
    }
    const target=follow.current<0?new Vector3():groups.current[follow.current].position
    const f=flight.current
    if(f){
      f.time=quiet?1:Math.min(1,f.time+delta/1.15)
      const t=MathUtils.smootherstep(f.time,0,1)
      controls.target.lerpVectors(f.origin,target,t)
      camera.position.lerpVectors(f.from,f.offset.clone().add(target),t)
      camera.position.y+=Math.sin(Math.PI*t)*f.lift
      if(t===1)flight.current=null
    }else if(follow.current>=0){
      camera.position.add(target).sub(controls.target)
      controls.target.copy(target)
    }
    controls.update()
    camera.updateMatrixWorld()
    const canvas=gl.domElement
    canvas.dataset.view=flight.current?'flight':follow.current<0?'overview':planets[follow.current].name
    const pose=camera.position.toArray().map(n=>n.toFixed(3)).join(',')
    if(canvas.dataset.pose!==pose)canvas.dataset.pose=pose
    canvas.dataset.spin=String(spins.current[selected].rotation.y)
    if(follow.current===selected)canvas.dataset.relative=camera.position.toArray()
      .map((n,k)=>(n-controls.target.getComponent(k))/planets[selected].radius).join(',')
    // Project into the canvas rectangle. Give the selection first claim on a label.
    const projected=new Vector3()
    const placed:{x:number,y:number}[]=[]
    for(let k=0;k<planets.length;k++){
      const i=(k+selected)%planets.length
      const node=names.current?.children[i] as HTMLElement|undefined
      if(!node)continue
      projected.copy(groups.current[i].position).project(camera)
      const x=(projected.x+1)*size.width/2
      const y=(1-projected.y)*size.height/2
      const hide=projected.z>1||projected.z< -1||x<0||x>size.width||y<0||y>size.height||
        (follow.current>=0 && i!==follow.current)||placed.some(p=>Math.abs(p.x-x)<(size.width<550?50:69)&&Math.abs(p.y-y)<23)
      node.hidden=hide
      if(!hide){
        placed.push({x,y})
        const r=planets[i].radius*size.height*1.38/camera.position.distanceTo(groups.current[i].position)
        node.style.transform='translate('+Math.max(35,Math.min(size.width-35,x))+'px,'+Math.max(12,y-r-15)+'px) translate(-50%,-50%)'
      }
    }
    if(playing||flight.current)invalidate()
  })
  return <>
    <Stars count={stars}/>
    <ambientLight intensity={.65}/>
    <directionalLight position={[-4,6,5]} intensity={2.8}/>
    <Sun/>
    {planets.map((p,i)=><group key={p.name}>
      {paths && <Track radius={p.track} selected={selected===i}/>}
      <group ref={g=>{if(g)groups.current[i]=g}} scale={p.radius}
        onClick={event=>{if(event.delta<5){event.stopPropagation();pick(i)}}}>
        <group rotation-z={i===6?1.7:.23}>
          <group ref={g=>{if(g)spins.current[i]=g}}><World planet={p} index={i} segments={segments}/></group>
        </group>
        {i===5 && <Rings/>}
      </group>
    </group>)}
  </>
}

export default function Scene(props:Props){
  return <Canvas frameloop="demand" dpr={Math.min(devicePixelRatio,1.5,settings[props.tier].dpr)}
    gl={{antialias:true,alpha:true}} camera={{position:[0,14,20],fov:40,near:.025,far:200}}
    onCreated={props.ready}>
    <System {...props}/>
  </Canvas>
}
