import type {Subject} from './model'
import {Button,Icon} from '../ui/components'

export function Photograph({subject}:{subject:Subject}){
  return <Button variant="secondary" onClick={()=>{
    const state=document.querySelector('canvas')?.dataset
    const pose=state?.pose?.split(',').map(Number)
    const shot={pose,spin:Number(state?.spin)||0,elapsed:Number(state?.elapsed)||0,...subject}
    if(state?.view===subject.name&&state.relative)shot.pose=state.relative.split(',').map(Number)
    history.pushState({shot},'', '/capture')
    window.dispatchEvent(new PopStateEvent('popstate'))
    window.scrollTo(0,0)
  }}><Icon name="Capture"/>Photograph</Button>
}
