import {test,expect} from 'vitest'
import {objects,match,events,terms,convert,logPosition,landmarks,readSaved,comparison} from './model'

test('catalog search accepts aliases, case, features and category filters',()=>{
  expect(objects).toHaveLength(16)
  expect(match(' M 31 ','Galaxies').map(o=>o.name)).toEqual(['Andromeda'])
  expect(match('MEssier 42','All')[0].name).toBe('Orion')
  expect(match('red spot','Planets')[0].name).toBe('Jupiter')
  expect(match('orion','Planets')).toEqual([])
  expect(match('','Black holes')).toHaveLength(2)
})
test('convert defined units and preserve the astronomical scale',()=>{
  expect(convert(1,'AU','km')).toBe(149597870.7)
  expect(convert(1,'ly','km')).toBe(9460730472580.8)
  expect(convert(149597870.7,'km','AU')).toBe(1)
  expect(convert(1,'ly','AU')).toBeCloseTo(63241.077,3)
  expect(logPosition(1e3)).toBe(0)
  expect(logPosition(1e12)).toBeCloseTo(.5)
  expect(logPosition(1e21)).toBe(1)
  expect(landmarks.every((p,i)=>!i||p.km>landmarks[i-1].km)).toBe(true)
})
test('comparison keeps references distinct and omits unavailable properties',()=>{
  const earth=objects.find(o=>o.name==='Earth')!
  const mars=objects.find(o=>o.name==='Mars')!
  const orion=objects.find(o=>o.name==='Orion')!
  expect(comparison(earth,mars,'AU')).toContainEqual(['Mean distance from Sun','1 AU','1.52 AU'])
  expect(comparison(earth,orion,'ly')).toContainEqual(['Distance from Earth','—','1,500 ly'])
  expect(comparison(orion,orion,'ly').some(row=>row[0].includes('diameter'))).toBe(false)
})
test('chronology and sources are complete',()=>{
  expect(events[0].years).toBe(0)
  expect(events.at(-1)?.years).toBe(13.8e9)
  expect(events.every((e,i)=>!i||e.years>events[i-1].years)).toBe(true)
  expect(new Set(objects.map(o=>o.id)).size).toBe(objects.length)
  for(const item of [...objects,...events,...terms]){
    expect(new URL(item.source).hostname).toMatch(/\.nasa\.gov$/)
    expect(item.text.length).toBeGreaterThan(20)
  }
})
test('reject corrupted saved records without silently overwriting them',()=>{
  expect(readSaved('{"mars":"Polar caps"}')).toEqual({mars:'Polar caps'})
  for(const input of ['null','[]','bad','{"mars":5}','{"unknown":""}'])expect(()=>readSaved(input)).toThrow()
})
