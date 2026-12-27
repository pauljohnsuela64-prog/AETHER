import {expect,test} from 'vitest'
import {Spherical,Vector3} from 'three'
import {startFlight,advanceFlight} from './flight'

test('a camera close to the seam takes the short arc without changing its preset',()=>{
  const start=new Vector3().setFromSphericalCoords(6,1,-3)
  const preset=new Spherical(3,1,.48)
  const move=startFlight(start,preset)
  expect(move.to.theta).toBeLessThan(-3)
  expect(move.to.theta).toBeGreaterThan(-3-Math.PI)
  expect(preset.theta).toBe(.48)
  expect(advanceFlight(move,start,.016,true)).toBe(true)
  expect(start.distanceTo(new Vector3().setFromSpherical(preset))).toBeLessThan(1e-10)
})

test('small focus adjustments settle sooner than wide ones and finish at the requested pose',()=>{
  const camera=new Vector3(0,0,4)
  const close=startFlight(camera,new Spherical(3.9,Math.PI/2,.1))
  const wide=startFlight(camera,new Spherical(2,1,2))
  expect(close.duration).toBeLessThan(wide.duration)
  expect(advanceFlight(wide,camera,.016,false)).toBe(false)
  for(let i=0;i<100;i++)advanceFlight(wide,camera,.016,false)
  expect(camera.distanceTo(new Vector3().setFromSpherical(wide.to))).toBeLessThan(1e-10)
})

test('reset returns exactly to the centerline without negative zero in the pose',()=>{
  const camera=new Vector3().setFromSphericalCoords(3.2,1.01,.62)
  const home=new Spherical(5.15,1.22,0)
  const reset=startFlight(camera,home)
  for(let i=0;i<100;i++)advanceFlight(reset,camera,.016,false)
  expect(camera.x).toBe(0)
  expect(camera.x.toFixed(3)).toBe('0.000')
})
