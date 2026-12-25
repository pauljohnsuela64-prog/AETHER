import {expect,test} from 'vitest'
import {govern, initialScale} from './resolution'

test('one missed second and alternating noise cannot lower quality',()=>{
  let state=initialScale(1)
  for(let i=0;i<20;i++) state=govern(state,i%2?16:23,16.7,1)
  expect(state.dpr).toBe(1)
})

test('persistent pressure steps down, cools off and recovers more slowly',()=>{
  let state=initialScale(1)
  const feed=(p95:number,n:number)=>{
    for(let i=0;i<n;i++) state=govern(state,p95,16.7,1)
    return state.dpr
  }
  expect(feed(20,2)).toBe(.9)
  expect(feed(35,5)).toBe(.9)
  expect(feed(35,1)).toBe(.7)
  expect(feed(40,30)).toBe(.6)
  expect(feed(15,15)).toBe(.6)
  expect(feed(8,7)).toBe(.6)
  expect(feed(8,1)).toBe(.7)
  expect(feed(8,60)).toBe(1)
})

test('honors mobile timing, caps, resizing and fractional pixel ratios',()=>{
  let state=initialScale(1.5)
  for(let i=0;i<20;i++) state=govern(state,26,33.3,1.5)
  expect(state.dpr).toBe(1)
  for(let i=0;i<120;i++) state=govern(state,8,33.3,1.5)
  expect(state.dpr).toBe(1.5)
  expect(govern(state,8,33.3,1.25).dpr).toBe(1.25)
  expect(initialScale(.5).dpr).toBe(.5)
})

test('repeated pressure and recovery cannot bounce every few seconds',()=>{
  let state=initialScale(1)
  const changes:number[]=[]
  for(let i=0;i<90;i++){
    const next=govern(state,i%12<3?31:6,16.7,1)
    if(next.dpr!==state.dpr) changes.push(i)
    state=next
  }
  expect(changes.length).toBeGreaterThan(0)
  expect(changes.slice(1).every((t,i)=>t-changes[i]>=6)).toBe(true)
})

test('sustained overload requires two fresh misses after four hold windows',()=>{
  let state=initialScale(1)
  const trace=[19,20,18,33,31,28,30,29].map(ms=>{
    state=govern(state,ms,16.7,1)
    return state.dpr
  })
  expect(trace).toEqual([1,.9,.9,.9,.9,.9,.9,.7])
})

test('a resize stall and isolated misses during the hold cannot force another drop',()=>{
  let state=initialScale(1)
  for(const ms of [20,20,70,12,17,14,20]) state=govern(state,ms,16.7,1)
  expect(state.dpr).toBe(.9)
})
