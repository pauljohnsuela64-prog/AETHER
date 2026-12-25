import {test, expect} from 'vitest'
import { adapt, frameStats, scenes, settings } from './catalog'

test('registry owns the map dependencies of each planet', () => {
  expect(scenes.Earth.maps).toHaveLength(3)
  expect(scenes.Saturn.rings).toBe(true)
  expect(scenes.Mars.maps).toHaveLength(1)
  for (const scene of Object.values(scenes)) {
    for (const url of scene.maps) expect(url.startsWith('/maps/')).toBe(true)
  }
})

test('frame percentiles include slow frames without averaging away stalls', () => {
  expect(frameStats([10,10,20,40])).toEqual({fps:50,p95:40})
})

test('adaptation has headroom, limits and distinct mobile targets', () => {
  expect(adapt('High',24,16.7)).toBe('Medium')
  expect(adapt('Medium',24,33.3)).toBe('Medium')
  expect(adapt('Low',45,33.3)).toBe('Low')
  expect(adapt('Low',8,16.7)).toBe('Medium')
  expect(adapt('High',5,16.7)).toBe('High')
  expect(settings.Low.stars).toBeLessThan(settings.High.stars)
})
