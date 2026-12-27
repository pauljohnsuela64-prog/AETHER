import {Photograph} from '../photo/Photograph'
import {lazy,Suspense,useCallback,useEffect,useRef,useState} from 'react'
import {Button,Icon,IconButton} from '../ui/components'
import {Boundary} from '../solar/Boundary'
import {types,preset,parse,type Planet} from './model'
import {Library} from './Library'
import './workshop.css'

const Scene=lazy(()=>import('./Scene'))
const media=matchMedia('(prefers-reduced-motion: reduce)')
const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home']

export default function Workshop({reduced}:{reduced:boolean}){
  const [planet,set]=useState(()=>preset('Ocean'))
  const [system,sync]=useState(media.matches)
  const quiet=reduced||system
  const [playing,play]=useState(!quiet)
  const [library,open]=useState(false)
  const [message,report]=useState('')
  const [failed,fail]=useState(false)
  const [ready,show]=useState(false)
  const lost=useCallback(()=>fail(true),[])
  const loaded=useCallback(()=>show(true),[])
  const command=useRef<(key:string)=>void>(()=>{})
  const file=useRef<HTMLInputElement>(null)
  const gas=planet.type==='Gas giant'
  const live=ready&&!failed
  useEffect(()=>{
    const update=()=>sync(media.matches)
    media.addEventListener('change',update)
    return ()=>media.removeEventListener('change',update)
  },[])
  useEffect(()=>{if(quiet)play(false)},[quiet])
  function load(next:Planet){
    set(next)
    command.current('Home')
    report('')
  }
  function slider(field:'water'|'detail'|'air'|'clouds'|'rings'|'light'|'speed',label:string){
    return <label className="dial">{label}
      <input type="range" min="0" max="100" value={planet[field]} aria-label={label}
        onChange={e=>set({...planet,[field]:e.target.valueAsNumber})}/>
      <span className="mono">{planet[field]}</span>
    </label>
  }
  return <div className="wrap workshop">
    <div className="line work-title">
      <div><h2 className="mono eyebrow">Create</h2><h3>Planet workshop</h3></div>
      <Button onClick={()=>open(true)}><Icon name="bookmark"/>Save & library</Button>
    </div>
    <div className="work-grid">
      <div className="studio">
        <div className="presets" role="group" aria-label="Planet type">
          {types.map(type=><button key={type} aria-pressed={planet.type===type}
            onClick={()=>load(preset(type))}><i style={{backgroundColor:preset(type).color}}/>{type}</button>)}
        </div>
        <div className="viewport">
          <div className="view" tabIndex={live?0:undefined} role="group" aria-label={planet.type+' preview'}
            aria-describedby="orbit-guide" onKeyDown={e=>{
              if(keys.includes(e.key)){e.preventDefault();command.current(e.key)}
            }}>
            {!failed&&<Boundary onFail={lost}><Suspense fallback={null}>
              <Scene {...{planet,playing,command,lost,loaded}}/>
            </Suspense></Boundary>}
            {!live&&<div className="still" role="img" aria-label={planet.type+' illustration'}
              style={{backgroundColor:planet.color,boxShadow:'0 0 46px '+planet.color+'55',
                backgroundImage:gas?'radial-gradient(circle at 30% 30%,transparent 15%,#020411 77%),repeating-linear-gradient(#fff5,transparent 9%,#35192788 14%)':undefined}}/>}
          </div>
          <div className="scope mono" role="status">{failed?'Static illustration':live?planet.type+' / '+planet.seed:'Preparing 3D…'}</div>
          {live&&<div className="row tools">
            <IconButton label="Zoom out" icon="minus" onClick={()=>command.current('-')}/>
            <IconButton label="Zoom in" icon="plus" onClick={()=>command.current('+')}/>
            <IconButton label="Center view" icon="focus" onClick={()=>command.current('Home')}/>
            <Button variant="secondary" onClick={()=>play(!playing)}>{playing?'Pause':'Rotate'}</Button>
          </div>}
        </div>
        <Photograph subject={{name:planet.type+' '+planet.seed,planet}}/>
        <p className="caption" id="orbit-guide">{failed?'3D unavailable. You can still edit and save settings.':
          'Drag or use arrow keys to orbit · Pinch, scroll or use + / − to zoom · Home to center'}</p>
      </div>
      <section className="controls" aria-label="Design settings">
        <div className="line"><h3>{planet.type}</h3>
          <Button variant="quiet" onClick={()=>load(preset(planet.type))}><Icon name="reset"/>Reset</Button>
        </div>
        {gas&&<p className="caption">Cloud bands only · No solid surface</p>}
        <div className="line seed">
          <label>Seed<input type="number" min={0} max={999999} value={planet.seed}
            onChange={e=>{if(e.target.validity.valid)set({...planet,seed:e.target.valueAsNumber||0})}}/></label>
          <Button variant="secondary" onClick={()=>load({...planet,seed:(planet.seed+1+Math.floor(Math.random()*999999))%1000000})}>Randomize</Button>
        </div>
        <label className="line tint">{gas?'Band color':'Surface color'}
          <input type="color" value={planet.color} onChange={e=>set({...planet,color:e.target.value})}/>
        </label>
        {slider('detail',gas?'Band density':'Terrain scale')}
        {!gas&&slider('water','Ocean level')}
        {slider('air','Atmosphere')}
        {slider('clouds','Cloud cover')}
        {slider('rings','Rings')}
        <div className="lighting">
          {slider('light','Light angle')}
          {slider('speed','Spin speed')}
        </div>
        <div className="row files">
          <input hidden type="file" accept=".json,application/json" ref={file} onChange={async e=>{
            const input=e.target.files?.[0]
            e.target.value=''
            if(!input)return
            try{
              if(input.size>8192)throw Error()
              load(parse(await input.text()))
              report('Planet imported')
            }catch{report('Invalid design. Choose a version 1 planet JSON file up to 8 KiB.')}
          }}/>
          <Button variant="secondary" onClick={()=>file.current?.click()}>Import JSON</Button>
          <a className="action secondary" download={'aether-'+planet.seed+'.json'}
            href={'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(planet,null,2))}>Export JSON</a>
        </div>
        <p role="status" className="caption">{message}</p>
      </section>
    </div>
    {library&&<Library planet={planet} load={load} close={()=>open(false)}/>}
  </div>
}
