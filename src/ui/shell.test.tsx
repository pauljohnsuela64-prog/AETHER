import { renderToReadableStream, renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { App } from '../App'

test('the library retains the studies link', async () => {
  const stream = await renderToReadableStream(<App path="/design-system" />)
  await stream.allReady
  const html = await new Response(stream).text()
  expect(html).toContain('Design system')
  expect(html).toContain('href="/experiments/a"')
  expect(html).toContain('role="tablist"')
})

test.each(['Capture'])('%s defers the camera', name => {
  const path = '/' + name.toLowerCase()
  const html = renderToStaticMarkup(<App path={path} />)
  expect(html).toContain('aria-current="page"')
  expect(html).toContain('Opening camera')
  expect(html).not.toContain('Placeholder only')
  expect(html).not.toContain('<canvas')
})

test('unknown paths offer a return to the library', () => {
  const html = renderToStaticMarkup(<App path="/unknown" />)
  expect(html).toContain('Page not found')
  expect(html).toContain('href="/design-system"')
})
