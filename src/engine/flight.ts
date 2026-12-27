import {MathUtils,Spherical,type Vector3} from 'three'

// Work in orbital coordinates so the camera never cuts through the subject.
export function startFlight(position:Vector3,destination:Spherical){
  const from=new Spherical().setFromVector3(position)
  const to=destination.clone()
  const delta=to.theta-from.theta
  // Only wrap turns across the seam. Recomputing a reset angle can produce -0.000.
  const revolution=2*Math.PI
  if(Math.abs(delta)>Math.PI)to.theta-=Math.round(delta/revolution)*revolution
  const travel=Math.hypot(to.theta-from.theta,to.phi-from.phi,Math.log(to.radius/from.radius))
  return {from,to,duration:Math.min(1.35,.45+travel*.7),progress:0}
}
export type Flight=ReturnType<typeof startFlight>

// The existing demand renderer stops requesting frames when this returns true.
export function advanceFlight(move:Flight,position:Vector3,dt:number,quiet:boolean){
  const {from,to,duration}=move
  move.progress=quiet?1:Math.min(1,move.progress+Math.min(dt,.08)/duration)
  const k=MathUtils.smootherstep(move.progress,0,1)
  position.setFromSphericalCoords(MathUtils.lerp(from.radius,to.radius,k),
    MathUtils.lerp(from.phi,to.phi,k),MathUtils.lerp(from.theta,to.theta,k))
  return move.progress===1
}
