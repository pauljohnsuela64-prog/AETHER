import {lazy,Suspense,useCallback,useEffect,useRef,useState} from 'react'
import {Button,Dialog,Icon} from '../ui/components'
import {Boundary} from '../solar/Boundary'
import {planets} from '../solar/system'
import {catalog} from '../discover/catalog'
import {attribution,creditPng,dimensions,frames,gallery,looks,type Grade,type Photo,type Subject} from './model'
import type {CameraAPI} from './View'
import './photo.css'

const View=lazy(()=>import('./View'))
const subjects:Subject[]=[...planets,...catalog].map(({name})=>({name}))
const neutral={fov:40,roll:0,x:0,y:0}
const credit='AETHER - Original procedural illustration'
function PhotoLink({photo,preview}:{photo:Photo,preview?:()=>void}){
  const [url,set]=useState('')
  useEffect(()=>{
    const link=URL.createObjectURL(photo.blob)
    set(link)
    return ()=>URL.revokeObjectURL(link)
  },[photo.blob])
  if(preview)return <button onClick={preview}><img src={url||undefined} alt={photo.name} loading="lazy"/>{photo.name}</button>
  return <a className="action secondary" href={url} download={photo.name+'.png'}>Download PNG</a>
}
function Print({photo,save,close}:{photo:Photo,save:(p:Photo|string)=>void,close:()=>void}){
  const [name,rename]=useState(photo.name)
  const [remove,confirm]=useState(false)
  return <Dialog title="Photograph" open close={close}>
    <PhotoLinkPreview photo={photo}/>
    <p>{photo.width} × {photo.height} · PNG</p>
    <label>Title<input value={name} maxLength={60} onChange={e=>rename(e.target.value)}/></label>
    <div className="photo-row">
      <Button disabled={!name.trim()} onClick={()=>save({...photo,name:name.trim()})}>Rename</Button>
      <PhotoLink photo={photo}/>
      <Button variant="quiet" onClick={()=>remove?save(photo.id):confirm(true)}>{remove?'Confirm delete':'Delete'}</Button>
    </div>
    <p>{photo.credit}</p>
    <Button variant="secondary" onClick={close}>Close preview</Button>
  </Dialog>
}
function PhotoLinkPreview({photo}:{photo:Photo}){
  const image=useRef<HTMLImageElement>(null)
  useEffect(()=>{
    const url=URL.createObjectURL(photo.blob)
    image.current!.src=url
    return ()=>URL.revokeObjectURL(url)
  },[photo])
  return <img ref={image} alt={photo.name}/>
}

export default function Photography(){
  const [incoming]=useState<Subject|undefined>(()=>history.state?.shot)
  const [subject,select]=useState<Subject>(incoming??subjects[5])
  const [grade,setGrade]=useState<Grade>(looks.Cinematic)
  const [lens,setLens]=useState(incoming?neutral:{...neutral,roll:-12})
  const [frame,frameAs]=useState(frames[0])
  const [high,quality]=useState(false)
  const [grid,thirds]=useState(false)
  const [guides,guide]=useState(false)
  const [clean,hide]=useState(false)
  const [failed,fail]=useState(false)
  const [loaded,load]=useState(false)
  const [busy,wait]=useState(false)
  const [status,say]=useState('')
  const [photos,list]=useState<Photo[]>([])
  const [selected,open]=useState<Photo>()
  const [last,result]=useState<Photo>()
  const api=useRef<CameraAPI|null>(null)
  const ready=useCallback(()=>load(true),[])
  const lost=useCallback(()=>{fail(true);hide(false)},[])
  const [width,height]=dimensions(frame,high)
  const mapped=['Saturn','Mars','Earth'].includes(subject.name)
  const poster=catalog.find(d=>d.name===subject.name)
  useEffect(()=>{
    let active=true
    gallery().then(items=>{if(active)list(items)}).catch(()=>{if(active)say('Gallery unavailable. You can still download new photographs.')})
    return ()=>{active=false}
  },[])
  useEffect(()=>{
    const exit=(e:KeyboardEvent)=>{if(e.key==='Escape')hide(false)}
    window.addEventListener('keydown',exit)
    return ()=>window.removeEventListener('keydown',exit)
  },[])
  async function save(change:Photo|string,captured=false){
    try{
      list(await gallery(change))
      say(captured?'Saved to this browser.':typeof change==='string'?'Photograph deleted.':'Photograph renamed.')
      if(!captured&&last?.id===(typeof change==='string'?change:change.id))result(typeof change==='string'?undefined:change)
    }catch{
      say('Gallery update failed. Check free space or browser permissions.'+(captured?' Download your PNG below.':''))
    }finally{open(undefined)}
  }
  async function shoot(){
    if(!api.current||busy)return
    wait(true);say('Rendering…');result(undefined)
    try{
      const source=await api.current.shoot(width,height)
      const info=mapped?attribution:credit
      const photo={name:subject.name+' '+frame.replace(':','×'),width,height,credit:info,
        id:Date.now()+'-'+Math.random(),blob:await creditPng(source,info)}
      result(photo)
      await save(photo,true)
    }catch(error){
      const reason=error instanceof Error?error.message:'Image unavailable'
      say('Export failed. '+reason+'. Try Standard resolution or reload to restore the camera.')
    }
    finally{wait(false)}
  }
  function slider(label:string,value:number,min:number,max:number,update:(n:number)=>void,unit=''){
    return <label className="dial"><span>{label}</span><span className="mono">{value}{unit}</span>
      <input type="range" aria-label={label} {...{value,min,max}} onChange={e=>update(+e.target.value)}/></label>
  }
  const choices=incoming?[incoming,...subjects.filter(s=>s.name!==incoming.name)]:subjects
  return <section className="wrap photo" data-clean={clean}>
    <header>
      <div><h2 className="mono eyebrow">Capture</h2><h3>Cosmic photography</h3></div>
      <div className="photo-row">
        <select disabled={busy} aria-label="Scene" value={subject.name} onChange={e=>{
          select(choices.find(s=>s.name===e.target.value)!)
          load(false);setLens(neutral);result(undefined);say('')
        }}>{choices.map(s=><option key={s.name}>{s.name}</option>)}</select>
        <a className="action secondary" href="#gallery">Gallery · {photos.length}</a>
      </div>
    </header>
    <div className="photo-studio">
      <div className="photo-left">
        <div className="matte">
          <div className="negative" style={{aspectRatio:width/height,width:'min(100%, '+(width/height*(clean?100:56))+'dvh)'}}
            role="group" aria-label="Camera viewport" tabIndex={0} aria-describedby="camera-help" onKeyDown={e=>{
              if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Home'].includes(e.key)){
                e.preventDefault();api.current?.move(e.key)
              }
            }}>
            {failed?<img alt={poster?poster.name+' illustration':'Saturn reference illustration'} src={poster?'/discover/'+poster.slug+'.jpg':'/saturn.webp'}/>:
              <Boundary onFail={lost}><Suspense fallback={null}>
                <View {...{api,subject,grade,ready,lost,...lens}}/>
              </Suspense></Boundary>}
            {!loaded&&!failed&&<span role="status" className="scene-wait mono">Preparing {subject.name}…</span>}
            {!clean&&grid&&<div className="thirds"/>}
            {!clean&&guides&&<div className="safe-frame"/>}
          </div>
          {!failed&&<button className="clear-view" aria-pressed={clean} onClick={()=>hide(!clean)}><Icon name="focus"/>{clean?'Show controls':'Clean view'}</button>}
        </div>
        <div className="photo-row framing">
          <select aria-label="Frame" value={frame} onChange={e=>frameAs(e.target.value)}>
            {frames.map(f=><option key={f}>{f}</option>)}
          </select>
          <label><input type="checkbox" checked={grid} onChange={()=>thirds(!grid)}/> Thirds</label>
          <label><input type="checkbox" checked={guides} onChange={()=>guide(!guides)}/> Guides</label>
          <Button variant="quiet" onClick={()=>{setLens(neutral);api.current?.move('Home')}}>Reset camera</Button>
        </div>
        <p id="camera-help">{failed?'3D unavailable. Showing a static '+(poster?poster.name:'Saturn')+' reference. Gallery downloads remain available.':
          'Drag or use arrows to orbit · Pinch, scroll or + / − to zoom · Home to recenter · Esc exits clean view'}</p>
        <div className="photo-row print-bar">
          <select aria-label="Resolution" value={high?'High':'Standard'} onChange={e=>quality(e.target.value==='High')}>
            <option>Standard</option><option>High</option>
          </select>
          <span className="mono">{width} × {height} PNG</span>
          <Button disabled={!loaded||failed||busy} onClick={shoot}><Icon name="focus"/>Take photo</Button>
        </div>
        <div className="photo-row"><p role="status">{status}</p>{last&&<PhotoLink photo={last}/>}</div>
      </div>
      <aside>
        <h4 className="mono">Film profile</h4>
        <div className="profiles">{Object.entries(looks).map(([name,look])=>
          <button key={name} aria-pressed={grade===look} onClick={()=>setGrade(look)}>{name}</button>)}</div>
        {slider('Exposure',grade.exposure,-100,100,v=>setGrade({...grade,exposure:v}),'%')}
        {slider('Bloom',grade.bloom,0,100,v=>setGrade({...grade,bloom:v}),'%')}
        {slider('Contrast',grade.contrast,50,160,v=>setGrade({...grade,contrast:v}),'%')}
        {slider('Saturation',grade.saturation,0,180,v=>setGrade({...grade,saturation:v}),'%')}
        {slider('Temperature',grade.temperature,-50,50,v=>setGrade({...grade,temperature:v}))}
        <h4 className="mono">Camera</h4>
        {slider('Field of view',lens.fov,18,85,v=>setLens({...lens,fov:v}),'°')}
        {slider('Roll',lens.roll,-180,180,v=>setLens({...lens,roll:v}),'°')}
        {slider('Horizontal',lens.x,-200,200,v=>setLens({...lens,x:v}))}
        {slider('Vertical',lens.y,-200,200,v=>setLens({...lens,y:v}))}
        <div className="photo-row">
          {['+','-'].map((key,i)=><Button variant="secondary" key={key} onClick={()=>api.current?.move(key)}>Zoom {i?'out':'in'}</Button>)}
        </div>
      </aside>
    </div>
    {(mapped||failed&&!poster)&&<p>{attribution}</p>}
    <section id="gallery" tabIndex={-1}>
      <h3>Local gallery</h3>
      <p>Saved only in this browser. Download a copy before clearing site data.</p>
      <div className="prints">{photos.map(photo=><PhotoLink key={photo.id} photo={photo} preview={()=>open(photo)}/>)}</div>
    </section>
    {selected&&<Print photo={selected} save={save} close={()=>open(undefined)}/>}
  </section>
}
