import { expect, test } from '@playwright/test'

for (const width of [360, 1280]) {
  test(`production shell at ${width}px`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.setViewportSize({ width, height: 720 })
    await page.goto('/design-system')
    await expect(page.getByRole('heading', { name: 'AETHER', level: 1 })).toBeVisible()
    await expect(page.getByRole('main')).toContainText('PHASE 00')
    await expect(page.locator('canvas')).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    expect(errors).toEqual([])
  })
}

test('production entry describes AETHER and distributes runtime license notices', async ({page,request})=>{
  await page.goto('/')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',/AETHER/)
  const notices=await request.get('/THIRD-PARTY-LICENSES.md')
  expect(notices.ok()).toBe(true)
  const text=await notices.text()
  for(const name of ['react','react-dom','three','@react-three/fiber']){
    expect(text).toContain('## '+name+' - ')
  }
  expect(text).toContain('Permission is hereby granted')
  const fiber=await request.get('/FIBER-LICENSE.txt')
  expect(fiber.ok()).toBe(true)
  expect(await fiber.text()).toContain('Copyright (c) 2019-2025 Poimandres')
})
