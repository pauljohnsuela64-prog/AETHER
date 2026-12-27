import {expect,test} from 'vitest'
import {preset,step,measure,advance,valid,limit,dt} from './model'

test('binary remains bound for over 20 periods',()=>{
  const lab=preset(1)
  const initial=measure(lab).energy
  let drift=0
  for(let i=0;i<128/dt;i++){
    step(lab)
    if(i%128===0){
      const {energy,momentum}=measure(lab)
      drift=Math.max(drift,Math.abs(energy/initial-1))
      expect(momentum).toEqual([0,0,0])
      expect(Math.hypot(...lab.bodies[0].p)).toBeCloseTo(1,4)
    }
  }
  expect(drift).toBeLessThan(1e-7)
})

test('equal elapsed time yields identical state at different frame rates',()=>{
  const a=preset(2),b=preset(2)
  for(let i=0;i<60;i++)advance(a,1/60)
  for(let i=0;i<30;i++)advance(b,1/30)
  expect(a.ticks).toBe(512)
  expect(a.bodies).toEqual(b.bodies)
  expect(measure(a).momentum.map(Math.abs).every(x=>x<1e-12)).toBe(true)
  expect(preset(2).ticks).toBe(0)
})

test('impact preserves mass and all components of momentum',()=>{
  const lab=preset(3)
  lab.bodies.forEach(b=>b.v[2]=.2)
  const before=measure(lab)
  for(let i=0;i<5/dt;i++)step(lab)
  expect(lab.bodies).toHaveLength(1)
  expect(lab.bodies[0].mass).toBe(before.mass)
  measure(lab).momentum.forEach((x,i)=>expect(x).toBeCloseTo(before.momentum[i],11))
})

test('editor rejects invalid or unbounded input',()=>{
  const lab=preset(0),b=lab.bodies[0]
  expect(valid(b,lab)).toBe(true)
  for(const mass of [-1,0,Infinity,NaN,101])expect(valid({...b,mass},lab)).toBe(false)
  expect(valid({...b,radius:0},lab)).toBe(false)
  expect(valid({...b,v:[0,NaN,0]},lab)).toBe(false)
  lab.bodies=Array(limit).fill(b)
  expect(valid({...b,id:99},lab)).toBe(false)
})
