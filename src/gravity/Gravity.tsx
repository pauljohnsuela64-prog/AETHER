import {Photograph} from '../photo/Photograph'
import {lazy,Suspense,useCallback,useEffect,useReducer,useRef,useState} from 'react'
import {Button,Icon} from '../ui/components'
import {Boundary} from '../solar/Boundary'
import {body,dt,limit,measure,names,preset,step,valid,type Body,type Lab} from './model'
import './gravity.css'

const Scene=lazy(()=>import('./Scene'))
const format=(x:number)=>Number(x.toPrecision(5)).toString()
const axes=['X','Y','Z']
const fits=[10,5.6,4.2,6.6,11,6]

function Editor({b,lab,apply}:{b:Body,lab:Lab,apply:(b:Body)=>void}){
  const [error,setError]=useState(false)
  const field=(name:string,value:number,min:number,max:number)=><label key={name}>{name}
    <input type="number" name={name} required step="any" min={min} max={max} defaultValue={value}/>
  </label>
  return <form onSubmit={e=>{
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    const get=(name:string)=>Number(data.get(name))
    const next={...b,mass:get('Mass'),radius:get('Radius'),p:axes.map(get),v:axes.map(x=>get('V'+x)),count:0}
    if(valid(next,lab))apply(next)
    else setError(true)
  }}>
    <div>{field('Mass',b.mass,.001,100)}{field('Radius',b.radius,.025,1)}</div>
    <p>Position · L</p><div>{axes.map((x,i)=>field(x,b.p[i],-100,100))}</div>
    <p>Velocity · L/T</p><div>{axes.map((x,i)=>field('V'+x,b.v[i],-20,20))}</div>
    {error&&<p role="alert">Check values and the body limit.</p>}
    <Button type="submit" variant="secondary">Apply changes</Button>
  </form>
}

export default function Gravity({reduced}:{reduced:boolean}){
  const [index,choose]=useState(0)
  const [lab,replace]=useState(()=>preset(0))
  const [id,select]=useState(1)
  const [playing,play]=useState(false)
  const [tracking,track]=useState(false)
  const [speed,setSpeed]=useState(1)
  const [failed,fail]=useState(false)
  const [revision,refresh]=useReducer(n=>n+1,0)
  const command=useRef<(key:string)=>void>(()=>{})
  const lost=useCallback(()=>{fail(true);play(false);track(false)},[])
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const pause=()=>{if(media.matches||document.hidden)play(false)}
    if(reduced)play(false)
    media.addEventListener('change',pause)
    document.addEventListener('visibilitychange',pause)
    return ()=>{
      media.removeEventListener('change',pause)
      document.removeEventListener('visibilitychange',pause)
    }
  },[reduced])
  const bs=lab.bodies
  const current=bs.find(b=>b.id===id)??bs[0]
  const stats=measure(lab)
  function reset(i:number){
    play(false);track(false);setSpeed(1);choose(i);replace(preset(i));select(1);refresh()
  }
  function pick(b:Body){select(b.id)}
  function single(){play(false);step(lab);refresh()}
  function apply(b:Body){
    play(false)
    const at=bs.findIndex(a=>a.id===b.id)
    if(at===-1){bs.push(b);lab.next++}
    else bs[at]=b
    lab.event=b.name+(at===-1?' added':' updated')
    pick(b);refresh()
  }
  const empty=!bs.length
  return <section className="wrap gravity">
    <header>
      <div><h2 className="mono eyebrow">Simulate</h2><h3>Gravity laboratory</h3></div>
      <label>Experiment<select value={index} onChange={e=>reset(Number(e.target.value))}>
        {names.map((s,i)=><option key={s} value={i}>{s}</option>)}
      </select></label>
    </header>
    <div className="lab-grid">
      <div>
        <div className="lab-view" role="group" aria-label="Gravity viewport" tabIndex={0}
          aria-describedby="lab-help" onKeyDown={e=>{
            if(e.target!==e.currentTarget||e.altKey||e.ctrlKey||e.metaKey)return
            if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','+','-',' ','.'].includes(e.key))return
            e.preventDefault()
            if(e.key===' '){if(!failed&&!empty)play(!playing)}
            else if(e.key==='.'){if(!empty)single()}
            else command.current(e.key)
          }}>
          {failed?<svg viewBox="-4 -4 8 8" role="img" aria-label="Static X Z projection">
            {bs.map(b=><circle key={b.id} cx={b.p[0]} cy={b.p[2]} r={b.radius} fill={b.color}/>)}
          </svg>:<Boundary onFail={lost}><Suspense fallback={<span className="scene-wait mono" role="status">Preparing orbits…</span>}>
            <Scene {...{lab,playing,tracking,speed,command,pick,refresh,lost}} selected={current} fit={fits[index]}/>
          </Suspense></Boundary>}
          <div className="lab-hud mono"><span>{failed?'Static view':playing?'Running':'Paused'}</span>
            <span>{(lab.ticks*dt).toFixed(4)} T</span></div>
          {!failed&&<div className="lab-zoom">
            {['+','-','Home'].map((key,i)=><button key={key} aria-label={['Zoom in','Zoom out','Restore view'][i]}
              onClick={()=>command.current(key)}><Icon name={i===0?'plus':i===1?'minus':'focus'}/></button>)}
          </div>}
          {current&&<div className="lab-ident mono" style={{color:current.color}}>● {current.name}</div>}
        </div>
        <div className="lab-tools">
          <Button disabled={failed||empty} onClick={()=>play(!playing)}>{playing?'Pause':'Play'}</Button>
          <Button disabled={empty} variant="secondary" onClick={single}>Step</Button>
          <select aria-label="Playback speed" value={speed} disabled={failed} onChange={e=>setSpeed(+e.target.value)}>
            {[.125,.25,.5,1,2,4].map(s=><option key={s} value={s}>{s}×</option>)}
          </select>
          <Button variant="quiet" onClick={()=>reset(index)}><Icon name="reset"/>Reset</Button>
        </div>
        {current&&<Photograph subject={{name:names[index]+' · '+current.name,bodies:bs,target:tracking?current.p:[0,0,0]}}/>}
        <p id="lab-help">{failed?'3D unavailable. Use Step to update the static projection.':
          'Drag or use arrows to orbit · Pinch, scroll or + / − to zoom · Space to play · Period to step'}</p>
        <dl>
          <div><dt>Total energy · ML²/T²</dt><dd>{format(stats.energy)}</dd></div>
          <div><dt>Momentum · ML/T</dt><dd>{stats.momentum.map(format).join(' / ')}</dd></div>
          <div><dt>Speed · L/T</dt><dd>{current?format(Math.hypot(...current.v)):'—'}</dd></div>
          <div><dt>From origin · L</dt><dd>{current?format(Math.hypot(...current.p)):'—'}</dd></div>
        </dl>
      </div>
      <aside>
        <div className="lab-line"><h4 className="mono">Bodies · {bs.length}/{limit}</h4>
          <Button variant="quiet" disabled={bs.length>=limit} onClick={()=>{
            const n=lab.next
            apply(body(n,'Body '+n,'#e1bfff',.02,.09,[1.4,.35*(n%5-2),.35*(Math.floor(n/5)%5-2)],[0,0,Math.sqrt((bs[0]?.mass??1)/1.4)]))
          }}><Icon name="plus"/>Add body</Button>
        </div>
        {current?<>
          <select aria-label="Selected body" value={current.id} onChange={e=>select(+e.target.value)}>
            {bs.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <div className="lab-line">
            <label><input type="checkbox" disabled={failed} checked={tracking} onChange={e=>track(e.target.checked)}/> Track body</label>
            <Button variant="quiet" onClick={()=>{
              play(false);bs.splice(bs.indexOf(current),1);select(bs[0]?.id??0)
              if(!bs.length)track(false)
              lab.event=current.name+' removed';refresh()
            }}>Remove</Button>
          </div>
          {playing?<div className="lab-live">
            <p>Mass · {format(current.mass)} M</p><p>Radius · {format(current.radius)} L</p>
            <p>Position · L</p><code>{current.p.map(format).join(' / ')}</code>
            <p>Velocity · L/T</p><code>{current.v.map(format).join(' / ')}</code>
            <Button variant="secondary" onClick={()=>play(false)}>Pause to edit</Button>
          </div>:<Editor key={current.id+'-'+revision} b={current} lab={lab} apply={apply}/>}
        </>:<p>Add a body to start.</p>}
        <p role="status">{lab.event}</p>
      </aside>
    </div>
    <details><summary>How the model works</summary>
      <p>One step advances 1/512 time unit (T). Mass (M) and length (L) use model units with G = 1.
        Velocity Verlet updates all pairs. Softening at 0.04 L limits close forces. Overlapping spheres merge,
        conserving mass and momentum while losing relative motion. Extreme speeds can skip impacts.</p>
      <p>Sizes and distances are illustrative. Trails start with up to 16 T of backward integration.
        Speed and distance refer to the selected body. Momentum shows X / Y / Z. Changes are temporary.
        Reset or changing experiments discards edits.</p>
    </details>
  </section>
}
