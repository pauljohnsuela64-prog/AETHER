import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from 'react'

export const routes=['Explore','Discover','Create','Simulate','Capture','Observatory'] as const

const paths = {
  Explore:'M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0M5 12C-8 24 32 0 19 12',
  Discover:'M4 4l1 3 3 1-3 1-1 3-1-3-2-1 2-1zM14 6q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8zM18 2v4m-2-2h4',
  Create:'M12 2l10 6-10 6L2 8zM2 12l10 6 10-6M2 16l10 6 10-6',
  Simulate:'M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M3 12a9 9 0 1 0 9-9M4 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  Capture:'M2 7h5l2-3h6l2 3h5v13H2zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  Observatory:'M3 18v-6a9 9 0 0 1 18 0v6M3 12h18M12 3v9M2 21h20',
  settings: 'M3 7h9m4 0h5M3 17h4m4 0h10M12 4h4v6h-4zM7 14h4v6H7z',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M5 19L19 5',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  layers: 'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
  pulse: 'M2 12h5l3-8 4 16 3-8h5',
  focus: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  star: 'M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1Z',
  reset: 'M4 5v6h6M4 11a8 8 0 1 1 2 7',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  info: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 11v5m0-9v.5',
  alert: 'M12 3L2 21h20ZM12 9v5m0 3v.5',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
}
type SymbolName = keyof typeof paths

export function Icon({name}: {name: SymbolName}) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}

type ButtonProps = ComponentProps<'button'>
export function Button({variant='primary', ...props}: ButtonProps & {variant?:'primary'|'secondary'|'quiet'}) {
  return <button type="button" {...props} className={'action '+variant} />
}

export function Tooltip({text, children}: {text:string, children:ReactNode}) {
  const [hidden, hide] = useState(false)
  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => { if (event.key === 'Escape') hide(true) }
    document.addEventListener('keydown',dismiss)
    return () => document.removeEventListener('keydown',dismiss)
  }, [])
  return <span className="tip" onFocus={() => hide(false)} onPointerEnter={() => hide(false)}>
    {children}
    {!hidden && <span role="tooltip">{text}</span>}
  </span>
}

export function IconButton({label,icon,...props}: ButtonProps & {label:string,icon:SymbolName}) {
  return <Tooltip text={label}>
    <button type="button" {...props} className="icon-control" aria-label={label}><Icon name={icon} /></button>
  </Tooltip>
}

export function Panel({title, number, children}: {title:string,number?:string,children:ReactNode}) {
  return <section className="panel">
    <h3>{title}{number && <span className="mono" aria-hidden="true">{number}</span>}</h3>
    {children}
  </section>
}

type Tab = {name:string,icon:SymbolName,content:ReactNode}
export function Tabs({label,items}: {label:string,items:Tab[]}) {
  const id = useId()
  const [active,select] = useState(0)
  return <>
    <div className="tabs" role="tablist" aria-label={label}>
      {items.map(({name,icon},i) =>
        <button key={name} role="tab" id={id+i} aria-selected={active===i}
          aria-controls={id+'panel'+i} tabIndex={active===i ? 0 : -1}
          onClick={() => select(i)}
          onKeyDown={event => {
            const n = items.length
            const target:Record<string,number> = {Home:0, End:n-1, ArrowRight:(i+1)%n, ArrowLeft:(i+n-1)%n}
            if (!Object.hasOwn(target,event.key)) return
            event.preventDefault()
            select(target[event.key])
            document.getElementById(id+target[event.key])?.focus()
          }}><Icon name={icon} />{name}</button>)}
    </div>
    {items.map(({name,content},i) => <div key={name} id={id+'panel'+i} aria-labelledby={id+i}
      role="tabpanel" tabIndex={0} hidden={i!==active}>{content}</div>)}
  </>
}

export function Slider({label,value,change,disabled}: {disabled?:boolean,label:string,value:number,change:(value:number)=>void}) {
  const id = useId()
  return <div className="slider">
    <label htmlFor={id}>{label} <span className="mono">{value}%</span></label>
    <input id={id} type="range" disabled={disabled} min="0" max="100" value={value} aria-valuetext={value+'%'}
      onChange={event => change(event.currentTarget.valueAsNumber)} />
  </div>
}

export function Dialog({title,open,close,children}: {
  title:string, open:boolean, close:()=>void, children:ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  },[open])
  return <dialog ref={ref} aria-labelledby={id} onCancel={close}>
    <div className="line"><h2 id={id}>{title}</h2><IconButton icon="close" label="Close" onClick={close} /></div>
    {children}
  </dialog>
}

export function DataDisplay({values}: {values:Record<string,string>}) {
  return <dl>{Object.entries(values).map(([term,value]) =>
    <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
}

export function Notice({kind,children}: {kind:'loading'|'empty'|'error'|'ready',children:ReactNode}) {
  return <div className={'notice '+kind} role={kind==='error'?'alert':'status'}>
    <Icon name={kind==='error'?'alert':kind==='loading'?'reset':kind==='empty'?'bookmark':'star'} />
    {children}
  </div>
}
