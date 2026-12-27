import {expect,test} from 'vitest'
import {dimensions,creditPng,looks} from './model'

test('frame dimensions keep exact ratios at both sizes',()=>{
  expect(dimensions('16:9',false)).toEqual([1920,1080])
  expect(dimensions('9:16',true)).toEqual([2160,3840])
  expect(dimensions('1:1',false)).toEqual([1440,1440])
  expect(dimensions('21:9',true)).toEqual([4032,1728])
  expect(looks.Monochrome.saturation).toBe(0)
})
test('malformed exports cannot enter the gallery',async()=>{
  await expect(creditPng(new Blob(['bad']),'AETHER')).rejects.toThrow()
})
