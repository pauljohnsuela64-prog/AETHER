import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import Scene, { type Command } from './Scene'
import { modeFor, modes, targets, type Mode } from './study'
import './study.css'

class Guard extends Component<{children: ReactNode, lost: () => void}, {failed: boolean}> {
  state = {failed:false}
  static getDerivedStateFromError() { return {failed:true} }
  componentDidCatch() { this.props.lost() }
  render() { return this.state.failed ? null : this.props.children }
}

const keys: Record<string, Command> = {
  ArrowLeft:'left', ArrowRight:'right', ArrowUp:'up', ArrowDown:'down',
  '+':'near', '=':'near', '-':'far', f:'focus',
}

function supported() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch { return false }
}

export default function Study({initial}: {initial: Mode}) {
  const [mode,setMode] = useState(initial)
  const [planet,select] = useState(targets[0])
  const [available,setAvailable] = useState(supported)
  const [moving,move] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [stats,report] = useState('Connecting…')
  const command = useRef<(action: Command) => void>(() => {})
  const lost = useCallback(() => setAvailable(false), [])
  useEffect(() => {
    document.title = modes[mode]+' · '+planet.name+' | AETHER'
  }, [mode, planet])
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const motion = () => move(!media.matches)
    function back() { setMode(modeFor(location.pathname) ?? initial) }
    function keyboard(event: KeyboardEvent) {
      if (event.metaKey || event.altKey || event.ctrlKey) return
      if (Object.hasOwn(keys, event.key)) {
        event.preventDefault()
        command.current(keys[event.key])
      }
      if (/^[123]$/.test(event.key)) select(targets[Number(event.key)-1])
    }
    window.addEventListener('keydown',keyboard)
    window.addEventListener('popstate',back)
    media.addEventListener('change', motion)
    return () => {
      window.removeEventListener('keydown',keyboard)
      window.removeEventListener('popstate',back)
      media.removeEventListener('change',motion)
    }
  }, [initial])

  return <main className={'lab '+mode}>
    <div className="sky" aria-hidden="true">
      {available && <Guard lost={lost}><Scene {...{planet,mode,moving,command,report,lost}} /></Guard>}
    </div>
    <header>
      <a className="brand" href="/" aria-label="Aether foundation">
        <svg viewBox="0 0 44 44" width="38" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 36 22 6l15 30-15-8Z"/><ellipse cx="22" cy="24" rx="22" ry="6" transform="rotate(-28 22 24)" />
        </svg>AETHER
      </a>
      <nav aria-label="Prototype">
        {Object.entries(modes).map(([id,name]) =>
          <button key={id} aria-pressed={mode===id} onClick={() => {
            if (id === mode) return
            history.pushState(null,'','/experiments/'+id+location.search)
            setMode(id as Mode)
          }}><b>{id.toUpperCase()}</b>{name}</button>)}
      </nav>
      <span className="stats">{available ? stats : 'TEXT MODE'}</span>
    </header>

    {available && mode === 'a' && <div className="tracks" aria-hidden="true"><i/><i/></div>}
    {available && mode === 'c' && <div className="scope" aria-hidden="true"><i/><i/><i/><i/></div>}
    <section className="readout" aria-live="polite">
      <small>{mode==='c' ? 'TARGET  /  ' : mode==='b' ? 'CHAPTER  ' : 'SOLAR INDEX   /   '}{planet.id}</small>
      <h1>{planet.name}</h1>
      {mode!=='b' && <dl>
        <dt>Class</dt><dd>{planet.type}</dd>
        <dt>Mean radius</dt><dd>{planet.radius} km</dd>
        <dt>Sun order</dt><dd>{planet.id}</dd>
      </dl>}
    </section>
    {available && mode==='a' && <aside><small>ORBITAL ORDER</small>
      <svg width="132" height="132" viewBox="-66 -66 132 132" aria-label="Illustrative orbit around the Sun">
        {[1,2,3,4,5,6].map(n => <circle key={n} r={n*10} fill="none" stroke="currentColor" opacity={n===Number(planet.id)?1:.23} />)}
        <circle r="5" fill="#ffda9d"/><circle cx={Number(planet.id)*8} cy={-Number(planet.id)*6} r="4" fill="currentColor"/>
      </svg><small>NOT TO SCALE</small></aside>}
    {available && mode==='c' && <aside><small>GUIDANCE / 01</small><strong>LOCKED</strong>
      <div className="bars"/><small>OPTICAL TRACK</small></aside>}
    {!available && <div role="alert">3D unavailable. Check WebGL 2 or local textures and reload. Target details remain available.</div>}
    <footer>
      <div className="targets" role="group" aria-label="Select target">
        {targets.map((p,i) => <button key={p.id} aria-pressed={planet===p} onClick={() => select(p)}>
          <i className={'dot d'+i}/>{p.name}</button>)}
      </div>
      {available && <>
        <span className="hint">Drag to orbit · Scroll or pinch to zoom</span>
        <div className="tools">
          <button aria-label="Zoom out" onClick={() => command.current('far')}>−</button>
          <button aria-label="Zoom in" onClick={() => command.current('near')}>+</button>
          <button onClick={() => command.current('focus')}>Focus</button>
          <button onClick={() => move(!moving)}>{moving?'Pause':'Play'}</button>
        </div>
      </>}
    </footer>
    <div className="credit">Maps adapted from <a href="https://www.solarsystemscope.com/textures/">Solar System Scope</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></div>
  </main>
}
