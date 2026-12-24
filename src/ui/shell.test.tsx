import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from '../App'

test('the library is the default shell and retains the studies link', () => {
  const html = renderToStaticMarkup(<App />)
  expect(html).toContain('Design system')
  expect(html).toContain('href="/experiments/a"')
  expect(html).toContain('role="tablist"')
})

test.each(['Explore','Discover','Create','Simulate','Capture'])('%s has an identified placeholder', name => {
  const path = '/' + name.toLowerCase()
  const html = renderToStaticMarkup(<App path={path} />)
  expect(html).toContain('aria-current="page"')
  expect(html).toContain('Placeholder')
  expect(html).toContain('>'+name+'</h2>')
  expect(html).not.toContain('<canvas')
})

test('unknown paths offer a return to the library', () => {
  const html = renderToStaticMarkup(<App path="/unknown" />)
  expect(html).toContain('Page not found')
  expect(html).toContain('href="/design-system"')
})
