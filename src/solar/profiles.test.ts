import {expect,test} from 'vitest'
import {planets} from './system'
import {profiles} from './profiles'

test.each(planets)('$name has distinct focus targets and appropriate science',p=>{
  const profile=profiles[p.name]
  expect(new Set(profile.sites.map(site=>site.name)).size).toBeGreaterThanOrEqual(2)
  if(p.kind.includes('giant')){
    expect(profile.layer).toBe('Atmosphere')
    expect(profile.summary).toContain('no solid surface')
  }
  expect(Boolean(profile.moons.length)).toBe(!['Mercury','Venus'].includes(p.name))
})
