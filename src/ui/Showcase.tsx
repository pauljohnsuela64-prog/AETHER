import { useState } from 'react'
import { Button, DataDisplay, Dialog, Icon, IconButton, Notice, Panel, Slider, Tabs } from './components'

const colors = [
  ['Deep Void','#05070D'], ['Space Surface','#0D1420'], ['Stellar White','#F0F3F8'],
  ['Celestial Blue','#7DBCE8'], ['Solar Gold','#C9A77C'], ['Signal Teal','#779C91'],
]

function Foundations() {
  return <div className="cards">
    <Panel title="Color palette">
      <ul className="palette">{colors.map(([name,hex]) => <li key={name}>
        <span style={{background:hex}} />{name}<code>{hex}</code>
      </li>)}</ul>
    </Panel>
    <Panel title="Typography">
      <p className="display">Cormorant Garamond</p>
      <p>Manrope for navigation, text and controls.</p>
      <p className="mono">IBM Plex Mono · 03 / 6,371 km</p>
    </Panel>
    <Panel title="Spacing">
      {['xs','sm','md','lg','xl','xxl'].map((step,i) => <div className="measure" key={step}>
        <code>{step}</code><span style={{width:'var(--'+step+')'}} />{[4,8,12,16,24,32][i]} px
      </div>)}
    </Panel>
    <Panel title="Depth and motion">
      <p>Fine outlines separate panels. Shadows lift temporary controls above the surface.</p>
      <DataDisplay values={{Hover:'160 ms',Entry:'420 ms'}} />
      <p>Reduced motion removes both transitions.</p>
    </Panel>
  </div>
}

function Controls({preferences}:{preferences:()=>void}) {
  const [open,show] = useState(false)
  const [saved,save] = useState(false)
  const [level,setLevel] = useState(64)
  const [pinned,pin] = useState(false)
  const adjust = (delta:number) => setLevel(value=>Math.max(0,Math.min(100,value+delta)))
  return <div className="cards">
    <Panel title="Buttons" number="01">
      <div className="row">
        <Button onClick={()=>show(true)}>Open dialog <Icon name="arrow"/></Button>
        <Button variant="secondary" onClick={preferences}>Preferences</Button>
        <Button variant="quiet" onClick={()=>save(!saved)} aria-pressed={saved}>
          <Icon name="bookmark"/>{saved?'Saved':'Save'}
        </Button>
      </div>
      <p className="caption">Primary, secondary and quiet actions</p>
      <Dialog title="Sample dialog" open={open} close={()=>show(false)}>
        <p>Save this example in the component preview? Reloading clears the example.</p>
        <div className="row">
          <Button onClick={()=>{save(true);show(false)}}>Save example</Button>
          <Button variant="secondary" onClick={()=>show(false)}>Cancel</Button>
        </div>
      </Dialog>
    </Panel>
    <Panel title="Icon controls" number="02">
      <div className="row">
        <IconButton icon="minus" label="Decrease intensity" disabled={pinned || level===0} onClick={()=>adjust(-5)}/>
        <IconButton icon="plus" label="Increase intensity" disabled={pinned || level===100} onClick={()=>adjust(5)}/>
        <IconButton disabled={pinned} icon="reset" label="Reset intensity" onClick={()=>setLevel(64)}/>
        <IconButton icon="focus" label="Lock intensity" aria-pressed={pinned} onClick={()=>pin(!pinned)}/>
      </div>
      <p className="caption">{pinned?'Intensity locked at '+level+'%':'Hover or focus for labels · Intensity '+level+'%'}</p>
    </Panel>
    <Panel title="Range slider" number="03">
      <Slider label="Intensity" value={level} change={setLevel} disabled={pinned}/>
      <div className="ends mono"><span>0%</span><span>100%</span></div>
    </Panel>
    <Panel title="Scientific data" number="04">
      <DataDisplay values={{Target:'Earth','Mean radius':'6,371 km',Class:'Terrestrial'}}/>
    </Panel>
  </div>
}

function States() {
  const [ready,finish] = useState(false)
  const [items,add] = useState(false)
  const [error,fail] = useState(true)
  return <div className="cards">
    <Panel title="Loading">
      <Notice kind={ready?'ready':'loading'}>{ready?'Preview ready':'Loading preview…'}</Notice>
      <Button variant="secondary" onClick={()=>finish(!ready)}>{ready?'Restart':'Finish loading'}</Button>
    </Panel>
    <Panel title="Empty">
      <Notice kind={items?'ready':'empty'}>{items?'One sample saved':'No saved examples'}</Notice>
      <Button variant="secondary" onClick={()=>add(!items)}>{items?'Clear sample':'Add sample'}</Button>
    </Panel>
    <Panel title="Error">
      <Notice kind={error?'error':'ready'}>{error?'Sample data unavailable':'Sample data restored'}</Notice>
      <Button variant="secondary" onClick={()=>fail(!error)}>{error?'Retry':'Simulate error'}</Button>
    </Panel>
  </div>
}

export default function Showcase({preferences}:{preferences:()=>void}) {
  return <Tabs label="Design system" items={[
    {name:'Components', icon:'grid', content:<Controls preferences={preferences}/>},
    {name:'Foundations', icon:'layers', content:<Foundations/>},
    {name:'States', icon:'pulse', content:<States/>},
  ]}/>
}
