import {Photograph} from '../photo/Photograph'
import {lazy,Suspense,useEffect,useCallback,useRef,useState} from 'react'
import {Button,IconButton} from '../ui/components'
import {planetPath,planets} from './system'
import {profiles} from './profiles'
import {Boundary} from './Boundary'
import './detail.css'

const Globe=lazy(()=>import('./Globe'))
const keys:Record<string,string>={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'near','=':'near','-':'far',r:'reset'}

export default function Detail({index,quiet}:{index:number,quiet:boolean}){
  const p=planets[index]
  const {sites,layer,summary,moons}=profiles[p.name]
  const slug=p.name.toLowerCase()
  const nasa='https://science.nasa.gov/'+slug+'/'
  const [failed,fail]=useState(false)
  const [ready,show]=useState(false)
  const [spin,rotate]=useState(false)
  const [pins,mark]=useState(true)
  const [active,select]=useState(-1)
  const markers=useRef<HTMLDivElement>(null)
  const command=useRef<(action:string,site?:number)=>void>(()=>{})
  const readyScene=useCallback(()=>show(true),[])
  const lost=useCallback(()=>fail(true),[])
  useEffect(()=>{if(quiet)rotate(false)},[quiet])
  const live=ready&&!failed
  function act(action:string,site=-1){
    rotate(false)
    if(action==='focus'||action==='reset')select(site)
    command.current(action,site)
  }
  return <div className="wrap solar detail">
    <div className="line breadcrumb">
      <a href={'/explore?planet='+slug}>← Solar system</a>
      <span className="mono">Planet 0{index+1} / 08</span>
      <a href={planetPath((index+1)%8)}>{planets[(index+1)%8].name} →</a>
    </div>
    <div className="observatory">
      <div className="orbit-view" role="group" aria-label={p.name+' camera'} aria-describedby={live?'globe-help':undefined}
        tabIndex={live?0:-1} onKeyDown={e=>{
          if(e.target!==e.currentTarget||e.altKey||e.ctrlKey||e.metaKey)return
          if(keys[e.key]){e.preventDefault();act(keys[e.key])}
          if(e.key===' '){e.preventDefault();rotate(!spin)}
        }}>
        {!live&&<div className="still" role="img" aria-label={p.name+' illustration'}><div style={{backgroundColor:p.color}}/></div>}
        {!failed&&<Boundary onFail={lost}><Suspense fallback={null}>
          <Globe {...{index,quiet,markers,command,spin,lost}} ready={readyScene}/>
        </Suspense></Boundary>}
        <div className="pins" ref={markers} hidden={!live||!pins}>
          {sites.map((s,i)=><button key={s.name} tabIndex={-1} aria-label={'0'+(i+1)+' '+s.name}
            data-active={active===i} onClick={()=>act('focus',i)}>0{i+1}</button>)}
        </div>
        {live&&<div className="zoom">
          <IconButton label="Zoom in" icon="plus" onClick={()=>act('near')}/>
          <IconButton label="Zoom out" icon="minus" onClick={()=>act('far')}/>
          <IconButton label="Reset camera" icon="reset" onClick={()=>act('reset')}/>
        </div>}
        <span className="mono plate" role="status">{failed?'Static view':live?'Illustrative view':'Loading globe…'}</span>
      </div>
      <aside className="readout" aria-label="Planet profile">
        <p className="mono">{p.kind} · {layer} view</p>
        <h2>{p.name}</h2>
        <Photograph subject={{name:p.name}}/>
        <p>{summary}</p>
        <dl>
          <dt>Diameter</dt><dd>{p.diameter.toLocaleString('en-US')} km</dd>
          <dt>From Sun</dt><dd>{p.au} AU</dd>
          <dt>Orbit</dt><dd>{p.days.toLocaleString('en-US')} days</dd>
        </dl>
        <p className="mono">{layer==='Surface'?'Surface landmarks':'Atmospheric features'}</p>
        {sites.map((s,i)=><button key={s.name} className="target" aria-pressed={active===i} onClick={()=>act('focus',i)}>
          <span className="mono">0{i+1}</span>{s.name}</button>)}
        <p aria-live="polite">{sites[active]?.note??(failed?'3D unavailable. Select a feature to read its field notes.':'Select a feature for a closer look.')}</p>
      </aside>
    </div>
    {live&&<div className="transport">
      <Button variant="secondary" aria-pressed={spin} onClick={()=>rotate(!spin)}>{spin?'Stop rotation':'Rotate'}</Button>
      <label><input type="checkbox" checked={pins} onChange={()=>mark(!pins)}/> Markers</label>
      <span id="globe-help">Drag or use arrows to orbit · Pinch, scroll or use +/− to zoom · Space to rotate · R to reset</span>
    </div>}
    <section className="satellites">
      <h3>{moons.length>1?'Selected moons':'Natural satellites'}</h3>
      {moons.length?moons.map(([name,note,color])=><div key={name}>
        <span aria-hidden="true" data-moon={name} style={{backgroundColor:color}}/><p><strong>{name}</strong>{note}</p>
      </div>):<p>{p.name} has no moons.</p>}
    </section>
    <div className="orbit-notes">
      <p>Illustrative colors, feature positions, rotation and moon sizes. Weather changes over time. Distances and sizes are not to scale.</p>
      <p>Science · <a href={nasa+'facts/'}>NASA {p.name}</a>{moons.length>0&&<> · <a href={index===2?'https://science.nasa.gov/moon/facts/':nasa+'moons/'}>NASA moon guide</a></>}.
      {' '}Rounded diameter and mean distance in astronomical units from <a href="https://www.jpl.nasa.gov/_edu/pdfs/scaless_reference.pdf">NASA/JPL</a>. Orbit in Earth days from the <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/">NASA fact sheet</a>.</p>
      {[2,3,5].includes(index)&&<p>Map adapted from <a href="https://www.solarsystemscope.com/textures/">Solar System Scope / INOVE</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>}
    </div>
  </div>
}
