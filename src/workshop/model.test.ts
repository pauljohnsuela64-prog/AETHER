import {test,expect} from 'vitest'
import {preset,parse,types,offset,readLibrary} from './model'

test('each preset regenerates identical shader coordinates after serialization',()=>{
  expect(types).toHaveLength(6)
  for(const type of types){
    const planet=preset(type)
    const copy=parse(JSON.stringify(planet))
    expect(copy).toEqual(planet)
    expect(offset(copy.seed)).toEqual(offset(planet.seed))
    expect(offset(copy.seed+1)).not.toEqual(offset(planet.seed))
  }
})
test('reject incompatible, partial, out of bounds or malformed designs',()=>{
  const base=preset('Ocean')
  for(const patch of [{version:2},{type:'Sun'},{seed:-1},{seed:2.1},{water:101},{color:'red'},{rings:null},{light:undefined},{extra:0}]){
    expect(()=>parse(JSON.stringify({...base,...patch}))).toThrow()
  }
  expect(()=>parse('{')).toThrow()
  expect(()=>parse(JSON.stringify({...preset('Gas giant'),water:30}))).toThrow()
})
test('saved designs survive reload and damaged libraries are rejected',()=>{
  const list=[{name:'Aurora',planet:preset('Ice')}]
  expect(readLibrary(JSON.stringify(list))).toEqual(list)
  expect(()=>readLibrary('[{"name":"X","planet":{}}]')).toThrow()
})
