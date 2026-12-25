import {adapt} from './catalog'

// Only change backing resolution. Keep meshes, sampled images and programs resident.
export function initialScale(cap:number) {
  return {dpr:Math.min(1,cap),over:0,under:0,cooldown:0}
}

export function govern(previous:ReturnType<typeof initialScale>, p95:number, budget:number, cap:number) {
  const {dpr,cooldown}=previous
  if(dpr>cap) return {...initialScale(cap),dpr:cap}
  // Discard four windows after a change, then start a fresh streak.
  if(cooldown>0) return {...previous,cooldown:cooldown-1}
  // A neutral tier classifies this one-second window against both thresholds.
  const signal=adapt('Medium',p95,budget)
  const over=signal==='Low'?previous.over+1:0
  const under=signal==='High'?previous.under+1:0
  if(over<2 && under<8) return {dpr,over,under,cooldown:0}

  const delta=over>=2?(p95>1.5*budget?-.2:-.1):.1
  const next=Math.min(cap,Math.max(.6,Math.round((dpr+delta)*100)/100))
  return {dpr:next,over:0,under:0,cooldown:next===dpr?0:4}
}
