import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon, routes } from '../ui/components'

const Orbit=lazy(()=>import('./Orbit'))
class StaticFallback extends Component<{children:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?null:this.props.children}
}

const descriptions=[
  'Tour the eight planets',
  'Find eight deep-space objects',
  'Design your own planet',
  'Experiment with gravity',
  'Frame a cosmic photograph',
  'Search and compare the cosmos',
]

function Saturn({reduced}:{reduced:boolean}){
  const [active,activate]=useState(false)
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const inJourney=()=>window.scrollY>0 && window.scrollY<2*Math.max(innerHeight,680)
    const update=()=>activate(!reduced && !motion.matches && inJourney())
    update()
    const start=()=>{if(inJourney() && !motion.matches && !reduced) activate(true)}
    motion.addEventListener('change',update)
    window.addEventListener('scroll',start)
    return ()=>{
      window.removeEventListener('scroll',start)
      motion.removeEventListener('change',update)
    }
  },[reduced])
  return <div className="sky" aria-hidden="true">
    <div className="saturn">
      <img src="/saturn.webp" alt="" width="1000" height="640"/>
      {active && <StaticFallback><Suspense fallback={null}><Orbit/></Suspense></StaticFallback>}
    </div>
  </div>
}

function Galaxy(){
  const frame=useRef<HTMLDivElement>(null)
  const [visible,show]=useState(false)
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        show(true)
        observer.disconnect()
      }
    },{rootMargin:'200px'})
    observer.observe(frame.current!)
    return ()=>observer.disconnect()
  },[])
  return <div ref={frame} className="galaxy" aria-hidden="true">
    {visible && <img src="/andromeda.webp" alt=""/>}
  </div>
}

export function Home({reduced}:{reduced:boolean}){
  useEffect(()=>{
    // A cold document can resolve its fragment before the React sections exist.
    if(!['#paths','#solar','#deep'].includes(location.hash)||scrollY||document.activeElement!==document.body)return
    const section=document.getElementById(location.hash.slice(1))
    section?.scrollIntoView({behavior:'instant'})
    section?.focus({preventScroll:true})
  },[])
  return <>
    <div className="journey">
      <Saturn reduced={reduced}/>
      <section className="wrap opening">
        <div className="lead">
          <p className="mono eyebrow">An interactive universe</p>
          <h2>A universe<br/>within reach.</h2>
          <p>Travel from the rings of Saturn to the light of distant galaxies.</p>
          <a className="action primary" href="#solar">Begin journey <Icon name="arrow"/></a>
        </div>
        <div className="line horizon">
          <a href="#solar" className="mono"><Icon name="arrow"/> Scroll to explore</a>
          <span className="mono"><Icon name="focus"/> 06 &nbsp; / &nbsp; Saturn</span>
        </div>
      </section>
      <section className="wrap chapter" id="solar" tabIndex={-1}>
        <div>
          <p className="mono eyebrow">01 &nbsp; Solar system</p>
          <h2>Saturn</h2>
          <p>From here, the rings look solid. Get closer and they break into billions of pieces of ice and rock.</p>
          <dl><dt>Order from the Sun</dt><dd>6th planet</dd><dt>One orbit</dt><dd>≈ 29.4 Earth years</dd></dl>
          <a className="visit" href="/explore/saturn">Visit Saturn <Icon name="arrow"/></a>
          <a className="onward" href="#deep">Beyond the Milky Way <Icon name="arrow"/></a>
        </div>
      </section>
    </div>
    <section className="wrap chapter deep" id="deep" tabIndex={-1}>
      <Galaxy/>
      <div>
        <p className="mono eyebrow">02 &nbsp; Deep space</p>
        <h2>Andromeda</h2>
        <p>The light reaching us from this spiral galaxy began its journey about 2.5 million years ago.</p>
        <dl><dt>Catalogue</dt><dd>Messier 31</dd><dt>Distance</dt><dd>≈ 2.5 million light-years</dd></dl>
        <a className="visit" href="/discover/andromeda">Visit Andromeda <Icon name="arrow"/></a>
        <a className="onward" href="#paths">Find your path <Icon name="arrow"/></a>
      </div>
    </section>
    <section className="wrap paths" id="paths" tabIndex={-1}>
      <p className="mono eyebrow">03 &nbsp; Experiences</p>
      <h2>Choose your path.</h2>
      {routes.map((name,i)=><a key={name} href={'/'+name.toLowerCase()}>
        <span className="portal"><Icon name={name}/></span><strong>{name}</strong><span>{descriptions[i]}</span>
        <small className="mono">Open now</small><Icon name="arrow"/>
      </a>)}
    </section>
    <section className="wrap launch">
      <h2>Take the controls.</h2>
      <p>Orbit Earth, Mars and Saturn in the engine playground.</p>
      <a className="action primary" href="/engine?body=Saturn">View Saturn in 3D <Icon name="arrow"/></a>
    </section>
  </>
}
