import {expect,test,type Page} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function check(page:Page,name:string){
  const canvas=page.locator('canvas')
  await expect(canvas).toHaveCount(1)
  await expect(canvas).toHaveAttribute('data-view','ready')
  await page.evaluate(()=>document.fonts.ready)
  const bytes=await page.evaluate(()=>{
    const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')] as PerformanceResourceTiming[]
    return entries.reduce((sum,e)=>sum+e.transferSize,0)
  })
  console.log(name,bytes)
  expect(bytes).toBeGreaterThan(0)
  expect(bytes).toBeLessThan(4*1024*1024)
  if(process.env.PLANET_EVIDENCE)await page.screenshot({path:'docs/planets/'+name+'.png',fullPage:true})
  const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
}

test('cold globe, camera journey, keyboard and return to selected orbit',async({page})=>{
  await page.setViewportSize({width:1440,height:900})
  await page.goto('/explore/earth')
  await check(page,'desktop')
  const canvas=page.locator('canvas')
  const camera=page.getByRole('group',{name:'Earth camera'})
  const before=await canvas.getAttribute('data-pose')
  await camera.press('ArrowRight')
  await expect(canvas).not.toHaveAttribute('data-pose',before!)
  await page.locator('.pins button').first().click()
  await expect(canvas).toHaveAttribute('data-view','flight')
  await expect(canvas).toHaveAttribute('data-view','ready')
  await expect(page.getByText(/pale band/)).toBeVisible()
  await page.getByLabel('Markers').uncheck()
  await expect(page.locator('.pins')).toBeHidden()
  await page.getByRole('button',{name:'Rotate',exact:true}).click()
  const still=await canvas.getAttribute('data-pose')
  await expect(canvas).not.toHaveAttribute('data-pose',still!)
  await page.getByText('← Solar system').click()
  await expect(page.getByRole('button',{name:'Earth',exact:true})).toHaveAttribute('aria-pressed','true')
  await page.getByRole('button',{name:'Mars',exact:true}).click()
  await page.getByText('Visit Mars').click()
  await expect(page).toHaveURL(/explore\/mars$/)
})

test.describe('phone',()=>{
  test.use({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'})
  test('touch markers, zoom and narrow layout',async({page})=>{
    await page.goto('/explore/jupiter')
    await check(page,'mobile')
    await page.locator('.pins button').first().tap()
    await expect(page.getByText(/long-lived/)).toBeVisible()
    const canvas=page.locator('canvas')
    await expect(canvas).toHaveAttribute('data-view','ready')
    const pose=await canvas.getAttribute('data-pose')
    await page.getByRole('button',{name:'Zoom out'}).tap()
    await expect(canvas).not.toHaveAttribute('data-pose',pose!)
    await page.setViewportSize({width:320,height:640})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320)
  })
})

test('direct routes, two centered features per world and context loss',async({page})=>{
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.emulateMedia({reducedMotion:'reduce'})
  for(const name of ['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune']){
    await page.goto('/explore/'+name.toLowerCase())
    await expect(page.getByRole('heading',{name,exact:true})).toBeVisible()
    const canvas=page.locator('canvas')
    await expect(canvas).toHaveAttribute('data-view','ready')
    for(const i of [0,1]){
      await page.locator('.target').nth(i).press('Enter')
      await expect.poll(async()=>page.locator('.pins button').nth(i).evaluate(pin=>{
        const p=pin.getBoundingClientRect(),v=pin.parentElement!.getBoundingClientRect()
        return Math.hypot(p.x+22-v.x-v.width/2,p.y+22-v.y-v.height/2)
      })).toBeLessThan(2)
    }
  }
  expect(errors).toEqual([])
  await page.locator('canvas').evaluate(c=>c.dispatchEvent(new Event('webglcontextlost')))
  await expect(page.getByText('Static view')).toBeVisible()
  await page.locator('.target').first().click()
  await expect(page.getByText(/Voyager 2/)).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
})

test('static planet retains field notes, sources and navigation',async({page})=>{
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(type:string,...args:unknown[]){
      return type.includes('webgl')?null:Reflect.apply(get,this,[type,...args])
    }})
  })
  await page.goto('/explore/saturn')
  await expect(page.getByText('Static view')).toBeVisible()
  await page.getByText('North polar hexagon').click()
  await expect(page.getByText(/six-sided/)).toBeVisible()
  await expect(page.getByText('Titan',{exact:true})).toBeVisible()
  await expect(page.getByText('NASA Saturn')).toHaveAttribute('href','https://science.nasa.gov/saturn/facts/')
  const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(violations.map(v=>v.id)).toEqual([])
  await page.getByText('← Solar system').click()
  await expect(page.getByRole('button',{name:'Saturn',exact:true})).toHaveAttribute('aria-pressed','true')
})
