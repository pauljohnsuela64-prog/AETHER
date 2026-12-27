import {Photograph} from '../photo/Photograph'
import {lazy,Suspense,useCallback,useEffect,useRef,useState} from 'react'
import {Button,Icon,IconButton} from '../ui/components'
import {Boundary} from '../solar/Boundary'
import {bySlug,catalog,type Destination} from './catalog'
import './discover.css'

const Scene=lazy(()=>import('./Scene'))
const categories=['All',...new Set(catalog.map(d=>d.category))]
const poster=(d:Destination)=>'/discover/'+d.slug+'.jpg'
const url=(d:Destination)=>'/discover/'+d.slug

function Atlas(){
  const [filter,set]=useState('All')
  const entries=catalog.filter(d=>filter==='All'||d.category===filter)
  return <div className="wrap discovery">
    <header className="atlas-heading">
      <p className="mono eyebrow">Deep space · Field guide</p>
      <h2>Discover</h2>
      <div className="line">
        <div className="row filters" role="group" aria-label="Filter destinations">
          {categories.map(c=><button key={c} aria-pressed={filter===c} onClick={()=>set(c)}>{c}</button>)}
        </div>
        <span className="mono" role="status">{entries.length} destinations</span>
      </div>
    </header>
    <div className="atlas">
      {entries.map(d=><a href={url(d)} key={d.slug}>
        <img loading="lazy" src={poster(d)} alt=""/>
        <span className="mono">{d.code}</span>
        <div><h3>{d.name}</h3><p>{d.kind}</p></div><Icon name="arrow"/>
      </a>)}
    </div>
    <p className="deep-note">All views are illustrations. Open a destination for its NASA reference and interactive controls.</p>
  </div>
}

const keys:Record<string,string>={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'near','=':'near','-':'far',f:'focus',r:'reset'}

function Observatory({entry,reduced}:{entry:Destination,reduced:boolean}){
  const [system,sync]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const quiet=reduced||system
  const [playing,play]=useState(!quiet)
  const [stars,showStars]=useState(true)
  const [lens,bend]=useState(true)
  const [failed,fail]=useState(false)
  const [ready,show]=useState(false)
  const command=useRef<(name:string)=>void>(()=>{})
  const lost=useCallback(()=>fail(true),[])
  const loaded=useCallback(()=>show(true),[])
  const live=ready&&!failed
  const hole=entry.category==='Black holes'
  const next=catalog[(catalog.indexOf(entry)+1)%catalog.length]
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>sync(media.matches)
    media.addEventListener('change',update)
    return ()=>media.removeEventListener('change',update)
  },[])
  useEffect(()=>{if(quiet)play(false)},[quiet])
  return <div className="wrap discovery">
    <div className="line deep-links">
      <a href="/discover">← Discover</a>
      <a href={url(next)}>{next.name} →</a>
    </div>
    <div className="deep-view">
      <div className="scope" role="group" tabIndex={live?0:-1} aria-label={entry.name+' camera'}
        aria-describedby={live?'scope-help':undefined} onKeyDown={e=>{
          if(e.target!==e.currentTarget||e.altKey||e.ctrlKey||e.metaKey)return
          if(keys[e.key]){e.preventDefault();command.current(keys[e.key])}
          if(e.key===' '){e.preventDefault();play(!playing)}
        }}>
        {!live&&<img src={poster(entry)} alt={entry.name+' illustration'}/>}
        {!failed&&<Boundary onFail={lost}><Suspense fallback={null}>
          <Scene {...{entry,quiet,playing,stars,lens,command,lost,loaded}}/>
        </Suspense></Boundary>}
        <span className="mono scope-status" role="status">{failed?'Static illustration':live?'Illustrative view':'Opening view…'}</span>
        {live&&<div className="scope-tools">
          <IconButton label="Zoom in" icon="plus" onClick={()=>command.current('near')}/>
          <IconButton label="Zoom out" icon="minus" onClick={()=>command.current('far')}/>
          <IconButton label="Reset camera" icon="reset" onClick={()=>command.current('reset')}/>
          <Button variant="secondary" onClick={()=>command.current('focus')}><Icon name="focus"/> Focus</Button>
        </div>}
      </div>
      <aside aria-label="Scientific profile">
        <p className="mono eyebrow">{entry.category} / {entry.code}</p>
        <h2>{entry.name}</h2>
        <p>{entry.kind}</p>
        <dl><dt>Distance from Earth</dt><dd>≈ {entry.distance} light-years</dd></dl>
        <p>{entry.fact}</p>
        <Photograph subject={{name:entry.name,stars,lens}}/>
        <a href={entry.source}>NASA Science ↗</a>
        <div className="field-note">
          <p className="mono">{failed?'Static view':'Viewing guide'}</p>
          <p>{failed?'3D is unavailable. The catalog and science profiles remain available. Reload to retry.':entry.guide}</p>
        </div>
      </aside>
    </div>
    {live&&<div className="row deep-tools">
      <Button variant="secondary" onClick={()=>play(!playing)}>{playing?'Pause':'Play'}</Button>
      <label><input type="checkbox" checked={stars} onChange={()=>showStars(!stars)}/> Background stars</label>
      {hole&&<label><input type="checkbox" checked={lens} onChange={()=>bend(!lens)}/> Lensing</label>}
      <p id="scope-help">Drag or use arrows to orbit · Pinch, scroll or +/− to zoom · F focus · R reset · Space play/pause</p>
    </div>}
    <p className="deep-note">Illustration · Colors, geometry, motion and relative sizes are artistic choices. {hole?'The accretion disk and gravitational lensing are visual approximations. No gravity or light paths are simulated.':'Positions and particle counts do not represent a measured star map.'}</p>
  </div>
}

export default function Discover({path,reduced}:{path:string,reduced:boolean}){
  const entry=bySlug(path.slice('/discover/'.length))
  useEffect(()=>{if(entry)document.title=entry.name+' · Discover · AETHER'},[entry])
  if(path==='/discover')return <Atlas/>
  return entry?<Observatory entry={entry} reduced={reduced}/>:
    <div className="wrap discovery"><h2>Destination not found</h2><a href="/discover">Return to Discover</a></div>
}
