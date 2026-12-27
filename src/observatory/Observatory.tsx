import {useState} from 'react'
import {Button,Icon,Tabs} from '../ui/components'
import {profiles} from '../solar/profiles'
import {categories,match,matches,objects,readSaved,references,terms,amount,type Entry} from './model'
import {Compare,Scale,Timeline} from './Instruments'
import './observatory.css'

const key='aether.observations.v1'
function load(){
  try{return readSaved(localStorage.getItem(key)??'{}')}
  catch{return null}
}
function Observation({item,saved,update}:{item:Entry,saved:Record<string,string>|null,update:(data:Record<string,string>)=>void}){
  const [note,write]=useState(saved?.[item.id]??'')
  const [message,report]=useState('')
  const exists=saved&&Object.hasOwn(saved,item.id)
  function persist(remove:boolean){
    try{
      // Merge with the latest local list so edits to other objects survive.
      const latest=load()
      if(!latest)throw Error()
      if(remove)delete latest[item.id]
      else latest[item.id]=note.trim()
      localStorage.setItem(key,JSON.stringify(latest))
      update(latest)
      write(remove?'':note.trim())
      report(remove?'Observation removed.':'Observation saved in this browser.')
    }catch{report('Could not save changes. Check storage permissions or free space.')}
  }
  if(!saved)return <p role="status">Saved observations are unavailable. You can still browse the catalog.</p>
  return <div className="obs-notes">
    <label>Observation · {item.name}
      <textarea rows={2} maxLength={300} placeholder="Add an optional note…" value={note}
        onChange={e=>{write(e.target.value);report('')}}/>
    </label>
    <div className="row">
      <Button variant="secondary" onClick={()=>persist(false)}><Icon name="bookmark"/>{exists?'Update observation':'Save observation'}</Button>
      {exists&&<Button variant="quiet" onClick={()=>persist(true)}>Remove observation</Button>}
      <span role="status">{message}</span>
    </div>
  </div>
}

function Profile({item}:{item:Entry}){
  const {planet,name,category,kind,code,text,path,source}=item
  const profile=planet&&profiles[name]
  return <>
    <div className="obs-cover">
      {planet?<div className="obs-world" style={{backgroundColor:planet.color}} data-world={name}/>:
        <img alt="" src={'/discover/'+item.id+'.jpg'}/>}
      <div className="obs-caption">
        <p className="mono">{category} &nbsp; / &nbsp; {code}</p>
        <h3>{name}</h3>
        <p>{kind}</p>
        <a className="action primary" href={path}>Visit {name}<Icon name="arrow"/></a>
      </div>
      <span className="mono">Illustration</span>
    </div>
    <div className="obs-facts">
      <p>{text}</p>
      {planet&&profile?<><dl>
        <div><dt>Equatorial diameter</dt><dd>{amount(planet.diameter)} km</dd></div>
        <div><dt>Mean distance from Sun</dt><dd>{planet.au} AU</dd></div>
        <div><dt>Year length</dt><dd>{amount(planet.days)} Earth days</dd></div>
      </dl>
      <p>Features · {profile.sites.map(s=>s.name).join(' and ')}</p>
      {profile.moons.length>0&&<p>Selected moons · {profile.moons.map(m=>m[0]).join(', ')}</p>}
      <p className="obs-small">Rounded measurements · <a href={references.sizes}>JPL dimensions</a> · <a href={references.periods}>NASA orbits</a></p></>:
      <dl><div><dt>Estimated distance from Earth</dt><dd>≈ {amount(item.ly!)} light-years</dd></div></dl>}
      <a href={source}>NASA · {name} ↗</a>
    </div>
  </>
}

function Encyclopedia(){
  const [query,search]=useState('')
  const [category,filter]=useState('All')
  const [selected,select]=useState(objects[0].id)
  const [saved,update]=useState(load)
  const [only,toggle]=useState(false)
  const results=match(query,category).filter(item=>!only||saved&&Object.hasOwn(saved,item.id))
  const item=results.find(o=>o.id===selected)??results[0]
  return <>
    <div className="obs-search">
      <input type="search" aria-label="Search encyclopedia" placeholder="Search objects, codes or features…" value={query} onChange={e=>search(e.target.value)}/>
      <select aria-label="Category" value={category} onChange={e=>filter(e.target.value)}>
        {categories.map(c=><option key={c} value={c}>{c==='All'?'All categories':c}</option>)}
      </select>
      <button disabled={!saved} aria-pressed={only} onClick={()=>toggle(!only)}>
        <Icon name="bookmark"/>Saved · {Object.keys(saved??{}).length}
      </button>
    </div>
    <div className="obs-split">
      <div>
        <p className="mono obs-count" role="status">{results.length} {results.length===1?'object':'objects'}{only?' saved':''}</p>
        {item&&<>
          <select className="obs-picker" aria-label="Choose object" value={item.id} onChange={e=>select(e.target.value)}>
            {results.map(o=><option key={o.id} value={o.id}>{o.name} · {o.code}</option>)}
          </select>
          <div className="obs-list" role="group" aria-label="Catalog results">
            {results.map(o=><button key={o.id} aria-pressed={item===o} onClick={()=>select(o.id)}>
              {o.planet?<span className="obs-swatch" style={{backgroundColor:o.planet.color}}/>:
                <picture>
                  <source media="(max-width:880px)" srcSet="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'/%3E"/>
                  <img src={'/discover/'+o.id+'.jpg'} alt=""/>
                </picture>}
              <span>{o.name}<small>{o.kind}</small></span>
              {saved&&Object.hasOwn(saved,o.id)?<Icon name="bookmark"/>:<Icon name="arrow"/>}
            </button>)}
          </div>
        </>}
      </div>
      {item?<article>
        <Profile item={item}/>
        <Observation key={item.id} item={item} saved={saved} update={update}/>
      </article>:<div className="obs-card">
        <h3>{only?'No saved matches':'No matching objects'}</h3>
        <p>Clear your filters or try a name such as Mars.</p>
        <Button variant="secondary" onClick={()=>{search('');filter('All');toggle(false)}}>Show all objects</Button>
      </div>}
    </div>
  </>
}

function Glossary(){
  const [query,search]=useState('')
  const found=terms.filter(t=>matches(t.name,query)||matches(t.text,query))
  return <>
    <input type="search" aria-label="Search glossary" placeholder="Search terms and definitions…" value={query} onChange={e=>search(e.target.value)}/>
    <p className="mono obs-count" role="status">{found.length?found.length+' of '+terms.length+' terms':'No matching terms'}</p>
    <div className="obs-terms">
      {found.map(t=><article key={t.name}>
        <h3>{t.name}</h3><p>{t.text}</p><a href={t.source} aria-label={'NASA reference for '+t.name}>NASA reference ↗</a>
      </article>)}
    </div>
  </>
}

export default function Observatory(){
  return <section className="wrap observatory">
    <header><div><p className="mono eyebrow">AETHER &nbsp; / &nbsp; Field guide</p><h2>Observatory</h2></div>
      <p>Explore the catalog, compare worlds and trace the history of the universe.</p>
    </header>
    <Tabs label="Observatory tools" items={[
      {name:'Encyclopedia',icon:'grid',content:<Encyclopedia/>},
      {name:'Compare',icon:'layers',content:<Compare/>},
      {name:'Scale',icon:'focus',content:<Scale/>},
      {name:'Timeline',icon:'pulse',content:<Timeline/>},
      {name:'Glossary',icon:'info',content:<Glossary/>},
    ]}/>
    <div className="obs-links row">
      <span className="mono">Experience the science</span>
      <a href="/explore">Tour the solar system ↗</a>
      <a href="/discover">Discover deep space ↗</a>
      <a href="/create">Design a planet ↗</a>
      <a href="/simulate">Experiment with gravity ↗</a>
      <a href="/capture">Take a photograph ↗</a>
    </div>
  </section>
}
