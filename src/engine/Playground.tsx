import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { Button, IconButton, Slider } from '../ui/components'
import { bodies, qualities, scenes, type Body, type Quality } from './catalog'
import type { Action } from './Camera'
import { Universe, type Metrics } from './Universe'
import './playground.css'

class Boundary extends Component<{children:ReactNode,failed:()=>void},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  componentDidCatch(){this.props.failed()}
  render(){return this.state.failed?null:this.props.children}
}

function available(){
  try{
    const gl=document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  }catch{return false}
}

function preference(key:string){
  try{return localStorage.getItem('aether.'+key)==='true'}catch{return false}
}

const shortcuts:Record<string,Action>={
  ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',
  '+':'near','=':'near','-':'far',f:'focus',
}

export default function Playground(){
  const [query]=useState(()=>new URLSearchParams(location.search))
  const [body,select]=useState<Body>(()=>bodies.find(b=>b===query.get('body'))??'Earth')
  const [quality,choose]=useState<Quality>(()=>qualities.find(q=>q===query.get('quality'))??'Adaptive')
  const [light,illuminate]=useState({angle:31,intensity:70})
  const [moving,play]=useState(()=>!preference('reducedMotion')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [metrics,report]=useState<Metrics>()
  const [state,status]=useState<'failed'|'lost'|'ready'|'loading'>(()=>available()?'loading':'failed')
  const [version,remount]=useState(0)
  const command=useRef<(action:Action)=>void>(()=>{})
  const blocked=state==='failed'||state==='lost'
  const definition=scenes[body]

  function change(next:Body){
    if(body===next) return
    select(next)
    report(undefined)
    if(!blocked) status('loading')
  }
  useEffect(()=>{
    document.title=body+' · Engine playground | AETHER'
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const stop=()=>{if(media.matches) play(false)}
    function key(event:KeyboardEvent){
      if(event.altKey||event.ctrlKey||event.metaKey||event.target instanceof HTMLInputElement||
        event.target instanceof HTMLSelectElement||blocked) return
      if(Object.hasOwn(shortcuts,event.key)){
        event.preventDefault()
        command.current(shortcuts[event.key])
      }
      if(/^[123]$/.test(event.key)){
        const next=bodies[Number(event.key)-1]
        if(next!==body){select(next);report(undefined);status('loading')}
      }
    }
    media.addEventListener('change',stop)
    window.addEventListener('keydown',key)
    return ()=>{
      media.removeEventListener('change',stop)
      window.removeEventListener('keydown',key)
    }
  },[blocked,body])
  function retry(){
    if(!available()){status('failed');return}
    report(undefined)
    status('loading')
    remount(v=>v+1)
  }
  return <main className="shell engine" data-contrast={preference('highContrast')} data-reduced={!moving}>
    <div className="viewport" aria-hidden="true">
      {state!=='failed' && <Boundary key={version} failed={()=>status('failed')}>
        <Universe {...{body,quality,moving,light,command,report,status}}/>
      </Boundary>}
    </div>
    <header className="engine-head">
      <a href="/design-system" aria-label="Aether design system" className="wordmark">
        <svg width="36" height="36" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M7 36 22 6l15 30-15-8Z"/><ellipse cx="22" cy="24" rx="22" ry="6" transform="rotate(-28 22 24)"/>
        </svg>AETHER
      </a>
      <div className="picker" role="group" aria-label="Planet">
        {bodies.map((name,i)=><button key={name} aria-pressed={name===body} onClick={()=>change(name)}>
          <span className={'orb orb'+i}/>{name}
        </button>)}
      </div>
      <span className="mono">ENGINE PLAYGROUND</span>
    </header>
    <section className="identity">
      <p className="eyebrow mono">SOL / {definition.index}</p>
      <h1>{body}</h1>
      <p>{definition.type} planet</p>
      <p role="status" className="mono">{state==='loading'?'Loading maps…':state==='ready'?'● Scene ready':''}</p>
    </section>
    {blocked && <section className="failure" role="alert">
      <h2>{state==='lost'?'Graphics interrupted':'3D unavailable'}</h2>
      <p>{state==='lost'?'Waiting for WebGL to recover. You can also restart the scene.':'Check WebGL 2 and local maps, then retry.'}</p>
      <Button onClick={retry}>Retry rendering</Button>
    </section>}
    <section className="instruments" aria-label="Scene controls">
      <h2>Scene controls</h2>
      <div className="camera">
        <IconButton disabled={blocked} label="Zoom out" icon="minus" onClick={()=>command.current('far')}/>
        <IconButton disabled={blocked} label="Zoom in" icon="plus" onClick={()=>command.current('near')}/>
        <IconButton disabled={blocked} label="Focus" icon="focus" onClick={()=>command.current('focus')}/>
        <Button disabled={blocked} variant="secondary" onClick={()=>play(!moving)}>{moving?'Pause':'Play'}</Button>
      </div>
      <Slider disabled={blocked} label="Sun angle" value={light.angle} change={angle=>illuminate({...light,angle})}/>
      <Slider disabled={blocked} label="Sun intensity" value={light.intensity} change={intensity=>illuminate({...light,intensity})}/>
      <label className="quality">Quality
        <select disabled={blocked} value={quality} onChange={e=>choose(e.currentTarget.value as Quality)}>
          {qualities.map(q=><option key={q}>{q}</option>)}
        </select>
      </label>
    </section>
    <div className="guide">Drag to orbit · Scroll or pinch to zoom · F to focus</div>
    <footer aria-label="Rendering diagnostics">
      <dl>{Object.entries({
        FPS:metrics?.fps,'P95 ms':metrics?.p95,Calls:metrics?.calls,Triangles:metrics?.triangles,
        Textures:metrics?.textures,Geometries:metrics?.geometries,Programs:metrics?.programs,Tier:quality==='Adaptive' && metrics?metrics.dpr+'× DPR':metrics?.tier,
      }).map(([name,value])=><div key={name}><dt>{name}</dt><dd>{blocked?'—':value??'…'}</dd></div>)}</dl>
      <div className="source">Maps adapted from <a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a>
        {' · '}<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></div>
    </footer>
  </main>
}
