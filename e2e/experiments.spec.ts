import { expect, test } from '@playwright/test'

test('WebGL failure keeps navigation and planet details', async ({page}) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null })
  await page.goto('/experiments/c')
  await expect(page.getByRole('alert')).toBeVisible()
  await page.keyboard.press('2')
  await expect(page.getByRole('heading')).toHaveText('Mars')
  await page.getByText('Observatory').click()
  await expect(page).toHaveURL(/experiments\/a$/)
  await expect(page.locator('dd').nth(1)).toHaveText('3,390 km')
})

test('compare all studies and preserve the target', async ({page}) => {
  const issues:string[] = []
  page.on('pageerror',e => issues.push(e.message))
  page.on('console',m => { if (m.type()==='error') issues.push(m.text()) })
  page.on('request',r => { if (r.url().startsWith('http') && !r.url().startsWith('http://127.0.0.1:4173/')) issues.push(r.url()) })
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/experiments/a')
  await expect(page.locator('canvas[data-resources]')).toBeVisible({timeout:15000})
  await expect(page.getByText('Play')).toBeVisible()
  await page.getByText('Cinematic').click()
  const draws = () => page.locator('canvas').evaluate(el =>
    JSON.parse(el.dataset.resources!).triangles as number)
  await expect.poll(draws).toBeGreaterThan(0)
  const earthTriangles = await draws()
  await page.getByText('Saturn',{exact:true}).click()
  await expect(page.getByRole('heading')).toHaveText('Saturn')
  await expect.poll(draws).toBeLessThan(earthTriangles)
  const ringedTriangles = await draws()
  expect(ringedTriangles).toBeGreaterThan(0)
  if (process.env.CAPTURE_TARGETS) await page.screenshot({path:'docs/screens/saturn.jpg',quality:88})
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('+')
  await page.getByText('Focus').click()
  await page.getByText('Navigator').click()
  await expect(page.getByRole('heading')).toHaveText('Saturn')
  await page.setViewportSize({width:360,height:740})
  await page.keyboard.press('2')
  await expect(page.getByRole('heading')).toHaveText('Mars')
  await expect(page.locator('canvas[data-resources]')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
  await expect.poll(draws).toBeLessThan(ringedTriangles)
  if (process.env.CAPTURE_TARGETS) await page.screenshot({path:'docs/screens/mars.jpg',quality:88})
  await page.goBack()
  await expect(page).toHaveURL(/experiments\/b$/)
  await expect(page.getByRole('heading')).toHaveText('Mars')
  await page.getByText('Play').click()
  await expect(page.getByText('Pause')).toBeVisible()
  expect(issues).toEqual([])
})
test('foundation stays isolated from textures and the 3D module', async ({page}) => {
  const requests: string[] = []
  page.on('request', request => requests.push(request.url()))
  await page.goto('/design-system')
  await expect(page.getByRole('link', {name:/Compare visual studies/})).toBeVisible()
  expect(requests.filter(url => /Laboratory|\/maps\//.test(url))).toEqual([])
})

test('check five round trips through the studies', async ({page}) => {
  test.skip(!process.env.CAPTURE_TARGETS)
  test.setTimeout(120000)
  for (let i=0; i<5; i++) {
    await page.goto('/experiments/a')
    const canvas = page.locator('canvas[data-resources]')
    await expect(canvas).toBeVisible({timeout:15000})
    console.log('Earth cycle', i+1, await canvas.getAttribute('data-resources'))
    await page.getByRole('link',{name:'Aether foundation'}).click()
    await expect(page.locator('canvas')).toHaveCount(0)
  }
})

