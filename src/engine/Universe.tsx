import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Camera, type CameraControl } from './Camera'
import { Planet, type Lighting } from './Planet'
import { Stars } from './Stars'
import { govern, initialScale } from './resolution'
import { frameStats, settings, type Body, type Quality, type Tier } from './catalog'

export type Metrics={fps:number,p95:number,calls:number,triangles:number,textures:number,geometries:number,programs:number,dpr:number,tier:Tier}
type Options={
  body:Body
  quality:Quality
  moving:boolean
  light:Lighting
  command:CameraControl
  report:(stats:Metrics)=>void
  status:(value:'lost'|'ready'|'loading')=>void
}

function Monitor({report,status,tier,adjust,moving}:Pick<Options,'report'|'status'|'moving'> & {
  tier:Tier,adjust?:(ratio:number)=>void
}) {
  const {gl,size,invalidate}=useThree()
  const lost=useRef(false)
  const samples=useRef<number[]>([])
  const elapsed=useRef(0)
  const started=useRef(false)
  const scale=useRef(initialScale(gl.getPixelRatio()))
  const profiling=useRef(new URLSearchParams(location.search).has('profile'))
  // Paused time must never count as a missed frame in the adaptive controller.
  const fresh=useRef(true)
  useLayoutEffect(()=>{
    samples.current.length=0
    elapsed.current=0
    fresh.current=true
    invalidate()
  },[moving,invalidate])
  useEffect(()=>{
    const canvas=gl.domElement
    function stop(e:Event){
      e.preventDefault()
      lost.current=true
      status('lost')
    }
    function recover(){
      lost.current=false
      samples.current=[]
      elapsed.current=0
      started.current=false
      scale.current=initialScale(gl.getPixelRatio())
      fresh.current=true
      status('loading')
      invalidate()
    }
    canvas.addEventListener('webglcontextlost',stop)
    canvas.addEventListener('webglcontextrestored',recover)
    return ()=>{
      canvas.removeEventListener('webglcontextlost',stop)
      canvas.removeEventListener('webglcontextrestored',recover)
    }
  },[gl,status,invalidate])
  useFrame(({scene,camera},dt)=>{
    if(lost.current || gl.getContext().isContextLost()) return
    gl.render(scene,camera)
    const canvas=gl.domElement
    if(canvas.dataset.stage!=='ready') return
    if(profiling.current) performance.mark('engine-frame')
    if(!canvas.dataset.started) canvas.dataset.started=String(Math.round(performance.now()))
    if(!started.current){
      started.current=true
      status('ready')
    }
    if(fresh.current){
      fresh.current=false
      if(moving)return
    }else{
      if(!moving)return
      elapsed.current+=dt
      samples.current.push(dt*1000)
      if(elapsed.current<1) return
    }
    const {fps,p95}=moving?frameStats(samples.current):{fps:0,p95:0}
    const {render,memory,programs}=gl.info
    const metrics={fps,p95,tier,dpr:gl.getPixelRatio(),calls:render.calls,triangles:render.triangles,
      textures:memory.textures,geometries:memory.geometries,programs:programs?.length??0}
    canvas.dataset.metrics=JSON.stringify(metrics)
    report(metrics)
    samples.current.length=0
    elapsed.current=0
    if(moving && adjust && !document.hidden){
      const cap=Math.min(devicePixelRatio,size.width<760?1.5:2)
      scale.current=govern({...scale.current,dpr:gl.getPixelRatio()},p95,size.width<760?33.3:16.7,cap)
      if(scale.current.dpr!==gl.getPixelRatio()) adjust(scale.current.dpr)
    }
  },1)
  return null
}

export function Universe(options:Options){
  const {body,moving,quality,command,light,status,report}=options
  const [automatic,adjust]=useState(1)
  const tier=quality==='Adaptive'?'High':quality
  const preset=settings[tier]
  return <Canvas frameloop={moving?'always':'demand'} camera={{position:[2,.6,6],fov:40,near:.05,far:110}}
    gl={{alpha:true,antialias:true}} dpr={Math.min(devicePixelRatio,quality==='Adaptive'?automatic:preset.dpr,innerWidth<760?1.5:2)}>
    <Camera body={body} moving={moving} command={command}/>
    <Stars count={preset.stars}/>
    <Planet key={body} body={body} tier={tier} moving={moving} light={light}/>
    <Monitor moving={moving} key={body+quality} report={report} status={status} tier={tier}
      adjust={quality==='Adaptive'?adjust:undefined}/>
  </Canvas>
}
