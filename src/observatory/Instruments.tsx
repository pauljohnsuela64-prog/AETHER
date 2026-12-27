import {useState} from 'react'
import {Button} from '../ui/components'
import {amount,comparison,convert,events,landmarks,logPosition,objects,references,type Entry,type Unit} from './model'

function Selector({label,value,choose}:{label:string,value:Entry,choose:(o:Entry)=>void}){
  return <label>{label}
    <select value={value.id} onChange={e=>choose(objects.find(o=>o.id===e.target.value)!)}>
      {objects.map(o=><option key={o.id} value={o.id}>{o.name}</option>)}
    </select>
  </label>
}
function Units({unit,set}:{unit:Unit,set:(u:Unit)=>void}){
  return <label>Distance units
    <select value={unit} onChange={e=>set(e.target.value as Unit)}>
      <option value="AU">Astronomical units</option><option value="km">Kilometers</option><option value="ly">Light-years</option>
    </select>
  </label>
}
function Sources(){
  return <p className="obs-small">Rounded planetary measurements and estimated deep-space distances. Conversions use the rounded values.
    {' '}<a href={references.sizes}>JPL dimensions</a> · <a href={references.periods}>NASA orbits</a> · <a href={references.units}>JPL units</a>
  </p>
}

export function Compare(){
  const [left,setLeft]=useState(objects.find(o=>o.id==='earth')!)
  const [right,setRight]=useState(objects.find(o=>o.id==='jupiter')!)
  const [unit,set]=useState<Unit>('AU')
  const pair=[left,right]
  const planets=left.planet&&right.planet
  const sizes=pair.map(o=>o.planet?.diameter??o.ly!)
  const max=Math.max(...sizes)
  const [larger,smaller]=sizes[0]>=sizes[1]?pair:[right,left]
  return <div className="obs-card">
    <h3>Compare objects</h3>
    <div className="obs-fields">
      <Selector label="First object" value={left} choose={setLeft}/>
      <Selector label="Second object" value={right} choose={setRight}/>
      <Units unit={unit} set={set}/>
    </div>
    {Boolean(left.planet)===Boolean(right.planet)?<>
      <p className="mono">{planets?'Equatorial diameter':'Estimated distance from Earth'} · linear scale</p>
      {pair.map((o,i)=><div key={i} className="obs-bar" aria-hidden="true">
        <span>{o.name}</span>
        <svg viewBox="0 0 100 4" preserveAspectRatio="none">
          <rect width={100*sizes[i]/max} height="4" fill={i?'var(--blue)':'var(--gold)'}/>
        </svg>
      </div>)}
      <p aria-live="polite">{larger.name} {planets?'has':'is'} about {amount(Number((max/Math.min(...sizes)).toPrecision(3)))}× {planets?'the diameter of':'as far from Earth as'} {smaller.name}.</p>
    </>:<p>Planetary distances use the Sun as their origin. Deep-space distances use Earth. Choose two planets or two deep-space objects to see a ratio.</p>}
    <table>
      <caption>Available properties · A dash means this property does not apply or is absent from the catalog.</caption>
      <thead><tr><th scope="col">Property</th>{pair.map((o,i)=><th key={i} scope="col"><a href={o.path}>{o.name} ↗</a></th>)}</tr></thead>
      <tbody>{comparison(left,right,unit).map(([name,v,w])=>
        <tr key={name}><th scope="row">{name}</th><td>{v}</td><td>{w}</td></tr>)}</tbody>
    </table>
    <div className="row">{pair.map((o,i)=><a key={i} href={o.source}>NASA · {o.name} ↗</a>)}</div>
    <Sources/>
  </div>
}

const ticks=Array.from({length:19},(_,i)=>i+3)
export function Scale(){
  const [exponent,set]=useState(()=>Math.log10(convert(1,'AU','km')))
  const km=10**exponent
  const nearest=landmarks.reduce((a,b)=>Math.abs(Math.log10(b.km)-exponent)<Math.abs(Math.log10(a.km)-exponent)?b:a)
  const [unit,units]=useState<Unit>('km')
  const format=(n:number)=>amount(convert(n,'km',unit))+' '+unit
  const marker=logPosition(km)*900
  return <div className="obs-card">
    <h3>Cosmic scale</h3>
    <p>From 1,000 km to 10²¹ km. Each tick to the right multiplies length by ten. The dots mark lengths along this scale.</p>
    <div className="obs-fields">
      <label>Jump to a length
        <select value={Math.abs(Math.log10(nearest.km)-exponent)<1e-8?String(nearest.km):''} onChange={e=>set(Math.log10(+e.target.value))}>
          <option disabled value="">Custom length</option>
          {landmarks.map(l=><option key={l.label} value={l.km}>{l.label}</option>)}
        </select>
      </label>
      <Units unit={unit} set={units}/>
    </div>
    <div className="obs-axis">
      <p className="mono">Selected length</p>
      <p className="obs-number">{format(km)}</p>
      <svg viewBox="0 0 900 130" preserveAspectRatio="none" aria-hidden="true">
        {ticks.map((n,i)=><path key={n} d={'M'+i*50+' 130 V'+(i%3===0?0:85)} stroke="var(--control)"/>)}
        {landmarks.map(l=><circle key={l.label} cx={900*logPosition(l.km)} cy={35+25*l.lane}
          r={nearest===l?10:5} fill={nearest===l?'var(--gold)':'var(--blue)'}/>)}
        <path d={'M'+marker+' 0 V130'} stroke="var(--gold)" strokeWidth="3"/>
      </svg>
      <input type="range" min="3" max="21" step=".000001" value={exponent} aria-label="Logarithmic length"
        aria-valuetext={format(km)} onChange={e=>set(+e.target.value)}
        onKeyDown={e=>{
          if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return
          e.preventDefault()
          const delta=e.key==='ArrowRight'||e.key==='ArrowUp'?1:-1
          set(Math.min(21,Math.max(3,exponent+delta*(e.shiftKey?1:.1))))
        }}/>
      <div className="mono">{['10³','10⁶','10⁹','10¹²','10¹⁵','10¹⁸','10²¹'].map(n=><span key={n}>{n}</span>)}</div>
      <p className="obs-small">Axis in km · From top to bottom, dots show diameters, distances from the Sun and distances from Earth.</p>
      <p className="obs-small">Drag the slider or try Shift + right arrow for ten times the length.</p>
    </div>
    <p aria-live="polite">Nearest on the log scale · <a href={nearest.object.path}>{nearest.label}</a> ≈ {format(nearest.km)}</p>
    <details><summary>All {landmarks.length} reference lengths</summary>
      <table>
        <caption>Shortest to longest · Choose a row's label to move the marker.</caption>
        <thead><tr><th scope="col">Reference</th><th scope="col">Length</th><th scope="col">Source</th></tr></thead>
        <tbody>{landmarks.map(l=><tr key={l.label}>
          <th scope="row"><button onClick={()=>set(Math.log10(l.km))}>{l.label}</button></th>
          <td>{format(l.km)}</td><td><a href={l.object.planet?references.sizes:l.object.source}>NASA ↗</a></td>
        </tr>)}</tbody>
      </table>
    </details>
    <Sources/>
  </div>
}

export function Timeline(){
  const [index,select]=useState(0)
  const event=events[index]
  return <div className="obs-card">
    <h3>Universe timeline</h3>
    <p>Estimated ages since the Big Bang. Markers follow event order with equal spacing, so even the first few minutes are visible.</p>
    <div className="obs-epochs" role="group" aria-label="Cosmic events">
      {events.map((e,i)=><button key={e.name} aria-pressed={index===i}
        onClick={()=>select(i)}><span className="mono">0{i+1}</span><small>{e.name}</small></button>)}
    </div>
    <div className="obs-epoch" aria-live="polite">
      <svg className="epoch-art" aria-hidden="true" viewBox="0 0 240 200">
        {Array.from({length:11},(_,n)=><ellipse key={n} cx="120" cy="100" rx={16+n*8} ry={15+n*2}
          transform={'rotate('+(n*16+index*18)+' 120 100)'} stroke="currentColor" opacity={.25+n*.05} fill="none"/>)}
        <circle cx="120" cy="100" r={4+index} fill="var(--gold)"/>
      </svg>
      <p className="mono">{event.when}</p>
      <h4>{event.name}</h4>
      <p>{event.text}</p>
      <a href={event.source}>NASA science reference ↗</a>
    </div>
    <div className="row">
      <Button disabled={!index} variant="secondary" onClick={()=>select(index-1)}>Earlier</Button>
      <Button disabled={index===events.length-1} onClick={()=>select(index+1)}>Later</Button>
    </div>
    <details><summary>Read the complete chronology</summary>
      <ol>{events.map(e=><li key={e.name}><strong>{e.when} · {e.name}</strong><p>{e.text} <a href={e.source}>NASA ↗</a></p></li>)}</ol>
    </details>
  </div>
}
