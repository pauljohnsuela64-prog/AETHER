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
