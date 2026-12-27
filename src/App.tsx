import { lazy, Suspense, useEffect, useState } from 'react'
import { Button, Dialog, Icon, IconButton } from './ui/components'
import { Eclipse } from './ui/Eclipse'
import { Showcase } from './ui/Showcase'
import { Home } from './home/Home'
import './ui/tokens.css'
import './home/home.css'
import './ui/shell.css'

const Observatory = lazy(()=>import('./observatory/Observatory'))
const Photography = lazy(()=>import('./photo/Photography'))
const Gravity = lazy(()=>import('./gravity/Gravity'))
const Workshop = lazy(()=>import('./workshop/Workshop'))
const Discover = lazy(()=>import('./discover/Discover'))
const Explore = lazy(()=>import('./solar/Explore'))
const routes = ['Explore','Discover','Create','Simulate','Capture','Observatory']

function usePreference(key:string) {
  const [enabled,set] = useState(() => {
    try { return localStorage.getItem(key)==='true' }
    catch { return false }
  })
  return [enabled, (value:boolean) => {
    set(value)
    try { localStorage.setItem(key,String(value)) }
    catch { /* Session-only behavior when storage is blocked. */ }
  }] as const
}

export function App({path:initial='/'}:{path?:string}) {
  const [path,navigate]=useState(initial)
  useEffect(()=>{
    const change=()=>navigate(location.pathname)
    window.addEventListener('popstate',change)
    return ()=>window.removeEventListener('popstate',change)
  },[])
  const [preferences,show] = useState(false)
  const [menu,expand] = useState(false)
  const [reduced,reduce] = usePreference('aether.reducedMotion')
  const [contrast,increase] = usePreference('aether.highContrast')
  const home = path==='/'
  const library = path==='/design-system'
  const current = path.startsWith('/discover/') ? 'Discover' : path.startsWith('/explore/') ? 'Explore' : routes.find(name => path==='/'+name.toLowerCase())
  const title = home ? 'A universe within reach' : library ? 'Design system' : current ?? 'Page not found'
  useEffect(() => { document.title = title+' · AETHER' },[title])

  return <div className="shell" data-home={home} data-reduced={reduced} data-contrast={contrast}>
    <a className="skip" href="#content">Skip to content</a>
    <header className="top" onKeyDown={e=>{
      if (e.key==='Escape' && menu) {
        expand(false)
        document.querySelector<HTMLButtonElement>('[aria-controls="routes"]')?.focus()
      }
    }}>
      <div className="wrap line">
        <a className="wordmark" href="/">
          <svg width="38" height="38" viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M7 36 22 6l15 30-15-8Z"/><ellipse cx="22" cy="24" rx="22" ry="6" transform="rotate(-28 22 24)"/>
          </svg><h1>AETHER</h1>
        </a>
        <nav aria-label="Experiences" id="routes" data-open={menu}>
          {routes.map(name => <a key={name} href={'/'+name.toLowerCase()}
            aria-current={name===current?'page':undefined}>{name}</a>)}
        </nav>
        <div className="row utilities">
          <a href="/design-system" className="icon-control" aria-label="Design system" aria-current={library?'page':undefined}>
            <Icon name="grid"/>
          </a>
          <IconButton label="Display preferences" icon="settings" onClick={()=>show(true)}/>
          <div className="mobile">
            <IconButton icon={menu?'close':'menu'} label={menu?'Close navigation':'Open navigation'}
              aria-expanded={menu} aria-controls="routes" onClick={()=>{
                expand(!menu)
                if (!menu) requestAnimationFrame(()=>document.querySelector<HTMLAnchorElement>('#routes a')?.focus())
              }}/>
          </div>
        </div>
      </div>
    </header>
    <main id="content" tabIndex={-1}>
      {home ? <Home reduced={reduced} routes={routes}/> : current==='Observatory' ?
        <Suspense fallback={<p role="status">Opening observatory…</p>}><Observatory/></Suspense> : current==='Capture' ?
        <Suspense fallback={<p role="status">Opening camera…</p>}><Photography/></Suspense> : current==='Simulate' ?
        <Suspense fallback={<p role="status">Opening laboratory…</p>}><Gravity reduced={reduced}/></Suspense> : current==='Create' ?
        <Suspense fallback={<p role="status">Opening workshop…</p>}><Workshop reduced={reduced}/></Suspense> : current==='Explore' ?
        <Suspense fallback={<p role="status">Opening solar system…</p>}><Explore reduced={reduced}/></Suspense> : current==='Discover' ?
        <Suspense fallback={<p role="status">Opening deep space…</p>}><Discover path={path} reduced={reduced}/></Suspense> : <>
      <div className="banner">
        <div className="wrap">
          <Eclipse/>
          <div className="intro">
            <p className="eyebrow mono">{library?'Phase 02 · Interface library':current?'Experience placeholder':'404'}</p>
            <h2>{title}</h2>
            <p>{library?'Interactive components, visual foundations and interface states.':
              current?'Placeholder only. This experience is planned for a later phase.':'This route is unavailable.'}</p>
          </div>
        </div>
      </div>
      <div className="wrap library">
        {library ? <Showcase preferences={()=>show(true)}/> :
          <a className="action secondary" href="/design-system">Return to design system <Icon name="arrow"/></a>}
      </div>
      </>}
      <footer className="wrap line">
        <span className="mono">{home?'AETHER / © 2026':'Archive / PHASE 00 · Project foundation'}</span>
        <a href="/engine">Engine playground <Icon name="arrow"/></a>
        <a href="/experiments/a">Compare visual studies <Icon name="arrow"/></a>
      </footer>
      {home && <p className="wrap credits">Saturn adapted from <a href="https://www.solarsystemscope.com/textures/">Solar System Scope / INOVE</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Andromeda is an illustration. Facts from NASA · <a href="https://science.nasa.gov/saturn/facts/">Saturn</a> / <a href="https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/">M31</a>.</p>}
    </main>
    <Dialog title="Display preferences" open={preferences} close={()=>show(false)}>
      <label><input type="checkbox" checked={reduced} onChange={e=>reduce(e.target.checked)}/> Reduce motion</label>
      <label><input type="checkbox" checked={contrast} onChange={e=>increase(e.target.checked)}/> Higher contrast</label>
      <p>Changes apply to the shell. System reduced motion is always respected.</p>
      <Button onClick={()=>show(false)}>Done</Button>
    </Dialog>
  </div>
}
