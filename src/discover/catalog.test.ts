import {expect,test} from 'vitest'
import {catalog,bySlug} from './catalog'

test('eight unique destination links resolve to sourced profiles',()=>{
  expect(catalog.map(d=>d.name)).toEqual(['Andromeda','Whirlpool','Orion','Eagle','Sagittarius A*','M87*','Pleiades','Omega Centauri'])
  for(const entry of catalog){
    expect(bySlug(entry.slug)).toBe(entry)
    expect(entry.source).toMatch(/^https:\/\/science.nasa.gov\//)
  }
  expect(bySlug('pluto')).toBeUndefined()
})
