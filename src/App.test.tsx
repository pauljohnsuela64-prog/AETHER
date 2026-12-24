import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './App'

test('renders a named foundation screen without a browser or GPU', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toMatch(/<main\b/)
  expect(html).toMatch(/<h1[^>]*>AETHER<\/h1>/)
  expect(html).toContain('PHASE 00')
  expect(html).not.toContain('<canvas')
})
