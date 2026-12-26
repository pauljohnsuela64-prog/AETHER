import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from './App'

test('renders a named foundation screen without a browser or GPU', () => {
  const html = renderToStaticMarkup(<App path="/design-system" />)
  expect(html).toMatch(/<main\b/)
  expect(html).toMatch(/<h1[^>]*>AETHER<\/h1>/)
  expect(html).toContain('PHASE 00')
  expect(html).not.toContain('<canvas')
})

test('homepage offers the story and all planned gateways without a GPU',()=>{
  const html=renderToStaticMarkup(<App />)
  expect(html).toContain('href="#solar"')
  expect(html).toContain('Andromeda')
  expect(html.match(/Coming soon/g)).toHaveLength(2)
  expect(html.match(/Open now/g)).toHaveLength(3)
  expect(html).not.toContain('<canvas')
})
