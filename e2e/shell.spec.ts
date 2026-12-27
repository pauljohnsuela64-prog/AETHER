import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function audit(page: Page) {
  const {violations} = await new AxeBuilder({page})
    .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
}

async function capture(page:Page, name:string) {
  if (process.env.SHELL_EVIDENCE) {
    await page.screenshot({path:'docs/shell/'+name+'.png',fullPage:name!=='preferences',animations:'disabled'})
  }
}

for (const width of [320,390,768,1024,1440]) {
  test('shell layout and local assets '+width, async ({page})=>{
    const urls:string[] = []
    page.on('request',r=>urls.push(r.url()))
    await page.setViewportSize({width,height:width<500?844:960})
    await page.goto('/design-system')
    await expect(page.getByRole('tab',{name:'Components'})).toBeVisible()
    const metrics = await page.evaluate(async ()=>{
      await document.fonts.ready
      const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
      return {
        width:document.documentElement.scrollWidth,
        fonts:[...document.fonts].filter(font=>font.status==='loaded').map(f=>f.family),
        load:Math.round(nav.loadEventEnd),
        fontsReady:Math.round(performance.now()),
        transfer:[nav,...resources].reduce((total,r)=>total+r.transferSize,0),
      }
    })
    console.log(metrics)
    expect(metrics.width).toBe(width)
    expect(metrics.fonts).toEqual(expect.arrayContaining(['Manrope','Cormorant','Plex']))
    expect(urls.filter(url=>!url.startsWith('http://127.0.0.1:4173/') || /Laboratory|\/maps\//.test(url))).toEqual([])
    await expect(page.locator('canvas')).toHaveCount(0)
    await capture(page,'components-'+width)
    if (width===390 || width===1440) await audit(page)
    if (width<=768) {
      await page.getByRole('button',{name:'Open navigation'}).click()
      await expect(page.getByRole('navigation')).toBeVisible()
      await expect(page.getByRole('link',{name:'Explore',exact:true})).toBeFocused()
      await capture(page,'menu-'+width)
      await page.keyboard.press('Escape')
      await expect(page.getByRole('button',{name:'Open navigation'})).toBeFocused()
    }
    for (const name of ['Foundations','States']) {
      await page.getByRole('tab',{name}).click()
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    }
  })
}

test('keyboard interaction, preferences, states and focus restoration',async ({page})=>{
  await page.goto('/design-system')
  // Navigation can finish before React mounts the first tab stop.
  const skip = page.getByRole('link',{name:'Skip to content'})
  await expect(skip).toBeAttached()
  await page.keyboard.press('Tab')
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  const tab = page.getByRole('tab',{name:'Components'})
  await tab.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab',{name:'Foundations'})).toBeFocused()
  await capture(page,'foundations')
  await audit(page)
  await page.keyboard.press('End')
  await capture(page,'states')
  await audit(page)
  await page.getByText('Retry').click()
  await expect(page.getByText('Sample data restored')).toBeVisible()
  await tab.click()
  const open = page.getByText('Open dialog')
  await open.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await audit(page)
  await page.keyboard.press('Escape')
  await expect(open).toBeFocused()
  const slider = page.getByRole('slider')
  await slider.press('ArrowRight')
  await expect(slider).toHaveValue('65')
  const lock = page.getByRole('button',{name:'Lock intensity'})
  await lock.focus()
  await expect(page.getByRole('tooltip')).toHaveText('Lock intensity')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('tooltip')).toHaveCount(0)
  await lock.click()
  await expect(slider).toBeDisabled()
  await page.getByRole('button',{name:'Display preferences'}).click()
  await page.getByLabel('Reduce motion').check()
  await page.getByLabel('Higher contrast').check()
  await capture(page,'preferences')
  await audit(page)
  await page.getByText('Done').click()
  await page.reload()
  await expect(page.locator('.intro')).toHaveCSS('animation-duration','0s')
  await expect(page.locator('.shell')).toHaveAttribute('data-contrast','true')
})

test('navigate all placeholders with system reduced motion and blocked storage',async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('Denied')}}))
  await page.goto('/')
  for (const name of ['Discover','Create','Simulate','Capture']) {
    await page.getByRole('link',{name,exact:true}).click()
    await expect(page.getByRole('heading',{name,exact:true})).toBeVisible()
    if(name==='Simulate'){
      await expect(page.getByText('Gravity laboratory')).toBeVisible()
      await audit(page)
      continue
    }
    if(name==='Create'){
      await expect(page.getByText('Planet workshop')).toBeVisible()
      await audit(page)
      continue
    }
    if(name==='Discover'){
      await expect(page.locator('.atlas a')).toHaveCount(8)
      await expect(page.locator('canvas')).toHaveCount(0)
      await audit(page)
      continue
    }
    await expect(page.getByText(/Placeholder only/)).toBeVisible()
    await expect(page.locator('.intro')).toHaveCSS('animation-duration','0s')
    await expect(page.locator('canvas')).toHaveCount(0)
  }
  await page.goBack()
  await expect(page).toHaveURL(/\/simulate$/)
})
test('each original study still loads directly without shell assets',async ({page})=>{
  test.setTimeout(60000)
  const fonts:string[] = []
  page.on('request',r=>{if (r.url().includes('/fonts/')) fonts.push(r.url())})
  for (const [id,mode] of [['a','Observatory'],['b','Cinematic'],['c','Navigator']]) {
    await page.goto('/experiments/'+id)
    await expect(page.locator('canvas[data-resources]')).toBeVisible({timeout:15000})
    await expect(page).toHaveTitle(new RegExp(mode))
    await expect(page.locator('.shell')).toHaveCount(0)
  }
  expect(fonts).toEqual([])
})

