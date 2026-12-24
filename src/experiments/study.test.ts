import { expect, test } from 'vitest'
import { modeFor, summarize } from './study'

test('only the three public experiments opt into rendering', () => {
  expect(['/', '/experiments/a', '/experiments/b', '/experiments/c', '/experiments/hybrid'].map(modeFor))
    .toEqual([null, 'a', 'b', 'c', null])
})

test('frame statistics include stalls and use total elapsed time', () => {
  expect(summarize([10, 10, 10, 50])).toEqual({ fps: 50, p95: 50 })
})
