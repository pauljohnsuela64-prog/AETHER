import {expect,test} from 'vitest'
import {planetIndex,planetPath,planets,position} from './system'

test('eight planets are ordered outward and use distinct display orbits',()=>{
  expect(planets.map(p=>p.name)).toEqual(['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'])
  planets.slice(1).forEach((p,i)=>{
    expect(p.au).toBeGreaterThan(planets[i].au)
    expect(p.track-p.radius).toBeGreaterThan(planets[i].track+planets[i].radius)
  })
})

test('a circular orbit keeps its radius and closes after one model year',()=>{
  for(const p of planets){
    const [x,z]=position(p,0)
    const [halfX,halfZ]=position(p,p.days/2)
    expect(Math.hypot(x,z)).toBeCloseTo(p.track)
    expect(halfX).toBeCloseTo(-x)
    expect(halfZ).toBeCloseTo(-z)
    expect(position(p,p.days)[0]).toBeCloseTo(x)
  }
})

test('period and scale values have separate physical and display units',()=>{
  expect(planets[2]).toMatchObject({au:1,diameter:12756,days:365.2})
  expect(planets[7].au).toBe(30.06)
  expect(planets[7].track).toBeLessThan(15)
})

test('links a planet to its own address and restores selection on return',()=>{
  expect(planetPath(3)).toBe('/explore/mars')
  expect(planetIndex('mars')).toBe(3)
  expect(planetIndex('pluto')).toBe(-1)
})
