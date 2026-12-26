import {useState} from 'react'
import {Button,Dialog} from '../ui/components'
import {key,readLibrary,type Entry,type Planet} from './model'

function current(){
  try{return readLibrary(localStorage.getItem(key)??'[]')}
  catch{return null}
}

export function Library({planet,load,close}:{planet:Planet,load:(p:Planet)=>void,close:()=>void}){
  const [list,set]=useState(current)
  const [name,edit]=useState(planet.type+' '+planet.seed)
  const [index,select]=useState<number|null>(null)
  const [message,report]=useState('')
  function write(next:Entry[],status:string){
    if(JSON.stringify(current())!==JSON.stringify(list)){
      report('Library changed. Close and reopen to refresh.')
      return
    }
    try{
      localStorage.setItem(key,JSON.stringify(next))
      set(next)
      select(null)
      report(status)
    }catch{report('Save failed. Check browser storage or export JSON.')}
  }
  return <Dialog open title="Planet library" close={close}>
    {!list?<p>Library unavailable. Storage is blocked or damaged. Export JSON to keep your design.</p>:<>
      <p>Saved only in this browser. Export a copy before clearing site data.</p>
      <form onSubmit={e=>{
        e.preventDefault()
        if(!name.trim())return
        if(index===null)write([...list,{name:name.trim(),planet}],'Saved')
        else write(list.map((item,i)=>i===index?{...item,name:name.trim()}:item),'Renamed')
      }}>
        <label>Name<input type="text" maxLength={40} required value={name} onChange={e=>edit(e.target.value)}/></label>
        <Button type="submit" disabled={!name.trim()}>{index===null?'Save planet':'Apply name'}</Button>
        {index!==null&&<Button variant="quiet" onClick={()=>select(null)}>Cancel</Button>}
      </form>
      <p role="status">{message||(!list.length?'No planets saved yet.':'')}</p>
      {list.map(({name,planet},i)=><div className="saved-world" key={i}>
        <strong>{name}</strong> · {planet.type}
        <div className="row">
          <Button variant="secondary" onClick={()=>{load(planet);close()}}>Load</Button>
          <Button variant="quiet" onClick={e=>{
            select(i);edit(name);report('')
            e.currentTarget.closest('dialog')?.querySelector('input')?.select()
          }}>Rename</Button>
          <Button variant="quiet" onClick={()=>{
            if(confirm('Delete '+name+' from this browser?'))write(list.filter((_,j)=>i!==j),'Deleted')
          }}>Delete</Button>
        </div>
      </div>)}
    </>}
  </Dialog>
}
