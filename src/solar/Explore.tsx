import {Photograph} from '../photo/Photograph'
import {lazy,Suspense,useCallback,useEffect,useRef,useState} from 'react'
import {Button,Icon,IconButton} from '../ui/components'
import {settings,type Tier} from '../engine/catalog'
import {planetIndex,planetPath,planets,position,type Action} from './system'
import {Boundary} from './Boundary'
import './solar.css'

const Scene=lazy(()=>import('./Scene'))
function Diagram({selected}:{selected:number}){
  return <svg className="diagram" viewBox="-12 -8 24 16" role="img" aria-label="Static diagram of eight orbits around the Sun">
    <circle r=".9" fill="#ffcb72"/>
    {planets.map((p,i)=>{
      const [x,z]=position(p,0)
      return <g key={p.name}>
        <ellipse rx={p.track} ry={p.track*.6} fill="none" stroke={i===selected?'#dfbd80':'#54708a'} strokeWidth=".04"/>
        <circle cx={x} cy={z*.6} r={p.radius} fill={p.color}/>
      </g>
    })}
  </svg>
}

const keys:Record<string,Action>={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'near','=':'near','-':'far',f:'focus',r:'reset'}
const speeds=[.25,1,4,16]

export default function Explore({reduced}:{reduced:boolean}){
  const [system,setSystem]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const sync=()=>setSystem(media.matches)
    media.addEventListener('change',sync)
    return ()=>media.removeEventListener('change',sync)
  },[])
  const quiet=reduced||system
  const index=planetIndex(location.pathname.slice('/explore/'.length))
  useEffect(()=>{
    if(index>=0)document.title=planets[index].name+' · Explore · AETHER'
  },[index])
  if(index>=0)return <Detail index={index} quiet={quiet}/>
  if(location.pathname!=='/explore')return <div className="wrap"><h2>Planet not found</h2><a href="/explore">Solar system</a></div>
  return <Overview quiet={quiet}/>
}

const Detail=lazy(()=>import('./Detail'))

function Overview({quiet}:{quiet:boolean}){
  const [play,setPlay]=useState(!quiet)
  const [failed,fail]=useState(false)
  const [ready,show]=useState(false)
  const [selected,select]=useState(()=>{
    const index=planetIndex(new URLSearchParams(location.search).get('planet'))
    return index<0?2:index
  })
  const [speed,setSpeed]=useState(1)
  const [labels,label]=useState(true)
  const [paths,trace]=useState(true)
  const [tier,quality]=useState<Tier>('Medium')
  const command=useRef<(action:Action,index:number)=>void>(()=>{})
  const names=useRef<HTMLDivElement>(null)
  const planet=planets[selected]
  const lost=useCallback(()=>fail(true),[])
  const live=ready&&!failed
  useEffect(()=>{if(quiet)setPlay(false)},[quiet])
  function run(action:Action){
    if(action==='reset'){
      select(2)
      setSpeed(1)
      setPlay(!quiet)
    }
    command.current(action,selected)
  }
  function pick(i:number){
    select(i)
    command.current('wide',i)
  }
  return <div className="solar wrap">
    <div className="solar-heading">
      <div><h2 className="mono eyebrow">Explore</h2><h3>Solar system</h3></div>
      <p className="mono">{failed?'Static view':!ready?'Loading':play?'In motion':'Paused'} · Compressed scale</p>
    </div>
    <div className="observatory">
      <div className="orbit-view" role="group" aria-label="Solar system camera" tabIndex={live?0:-1}
        aria-describedby="orbit-help" onKeyDown={e=>{
          if(e.target!==e.currentTarget||e.ctrlKey||e.altKey||e.metaKey)return
          if(/^[1-8]$/.test(e.key))pick(Number(e.key)-1)
          else if(e.key===' '){e.preventDefault();setPlay(!play)}
          else if(keys[e.key]){e.preventDefault();run(keys[e.key])}
        }}>
        {!live && <Diagram selected={selected}/>}
        {!failed && <Boundary onFail={()=>fail(true)}><Suspense fallback={null}>
          <Scene {...{command,names,selected,speed,paths,tier,quiet,pick}} playing={play}
            ready={()=>show(true)} lost={lost}/>
        </Suspense></Boundary>}
        <div className="orbit-names" ref={names} hidden={!labels||!live} aria-hidden="true">
          {planets.map((p,i)=><span data-selected={selected===i} key={p.name}>{p.name}</span>)}
        </div>
        {live && <div className="zoom">
          <IconButton label="Zoom in" icon="plus" onClick={()=>run('near')}/>
          <IconButton label="Zoom out" icon="minus" onClick={()=>run('far')}/>
          <IconButton label="Reset system" icon="reset" onClick={()=>run('reset')}/>
        </div>}
      </div>
      <aside className="readout" aria-label="Selected planet">
        <div aria-live="polite" aria-atomic="true">
          <p className="mono">0{selected+1} &nbsp; / &nbsp; {planet.kind}</p>
          <h3 key={planet.name}>{planet.name}</h3>
          <dl>
            <dt>Diameter</dt><dd>{planet.diameter.toLocaleString('en-US')} km</dd>
            <dt>From Sun</dt><dd>{planet.au} AU</dd>
            <dt>Orbit</dt><dd>{planet.days.toLocaleString('en-US')} days</dd>
          </dl>
        </div>
        {!failed && <div className="row" style={{visibility:ready?'visible':'hidden'}}>
          <Button onClick={()=>run('focus')}><Icon name="focus"/> Focus</Button>
          <Button variant="secondary" onClick={()=>run('wide')}>Overview</Button>
        </div>}
        <a className="action secondary" href={planetPath(selected)}>Visit {planet.name} <Icon name="arrow"/></a>
        <Photograph subject={{name:planet.name,pose:undefined}}/>
        {failed && <p role="status">Static view. 3D is unavailable. Select a planet below for its data.</p>}
      </aside>
    </div>
    <div className="planet-strip" role="group" aria-label="Select a planet">
      {planets.map((p,i)=><button key={p.name} aria-pressed={selected===i} onClick={()=>pick(i)}>
        <span style={{backgroundColor:p.color}} aria-hidden="true"/>{p.name}
      </button>)}
    </div>
    {!failed && <div style={{visibility:ready?'visible':'hidden'}} className="transport" role="group" aria-label="Simulation controls">
      <Button variant="secondary" onClick={()=>setPlay(!play)}><span aria-hidden="true">{play?'Ⅱ':'▶'}</span>{play?'Pause':'Play'}</Button>
      <label>Speed<select value={speed} onChange={e=>setSpeed(Number(e.target.value))}>
        {speeds.map(s=><option key={s} value={s}>{s}×</option>)}
      </select></label>
      <label><input type="checkbox" checked={labels} onChange={()=>label(!labels)}/> Labels</label>
      <label><input type="checkbox" checked={paths} onChange={()=>trace(!paths)}/> Orbits</label>
      <label>Quality<select value={tier} onChange={e=>quality(e.target.value as Tier)}>
        {Object.keys(settings).map(t=><option key={t}>{t}</option>)}
      </select></label>
    </div>}
    <div className="orbit-notes">
      <p id="orbit-help">{live && 'Drag to orbit · Pinch or scroll to zoom. With camera focused use arrows, +/−, 1–8 to select, F to focus, Space to play or pause and R to reset.'}</p>
      <p>Sizes and distances use different compressed scales. Circular paths, starting positions and spin are illustrative. At 1×, one second represents one Earth day of orbital motion. This is not an ephemeris.</p>
      <p>Rounded equatorial diameters and mean solar distances in astronomical units (AU) from <a href="https://www.jpl.nasa.gov/_edu/pdfs/scaless_reference.pdf">NASA/JPL</a>. Orbital periods in Earth days from the <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/">NASA Planetary Fact Sheet</a>. Maps adapted from <a href="https://www.solarsystemscope.com/textures/">Solar System Scope / INOVE</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>
    </div>
  </div>
}
