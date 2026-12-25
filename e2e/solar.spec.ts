import {expect,test,type Page} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const planets=['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune']
const button=(page:Page,name:string)=>page.getByRole('button',{name,exact:true})
async function audit(page:Page){
  const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
}
async function capture(page:Page,name:string){
  if(process.env.SOLAR_EVIDENCE)await page.screenshot({path:'docs/solar/'+name+'.png',fullPage:true})
}

test('cold overview, motion controls, keyboard journeys and accessibility',async({page})=>{
  await page.setViewportSize({width:1440,height:960})
  const external:string[]=[]
  const errors:string[]=[]
  page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/'))external.push(r.url())})
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/explore')
  const canvas=page.locator('canvas')
  await expect(canvas).toHaveAttribute('data-view','overview')
  const earth=page.locator('.orbit-names span').nth(2)
  const before=await earth.getAttribute('style')
  await expect.poll(()=>earth.getAttribute('style')).not.toBe(before)
  await page.getByLabel('Speed').selectOption('4')
  await button(page,'Pause').click()
  await expect(button(page,'Play')).toBeVisible()
  await page.waitForFunction(()=>performance.getEntriesByType('resource').filter(e=>e.name.includes('/maps/')).length===3)
  const metrics=await page.evaluate(()=>{
    const res=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')] as PerformanceResourceTiming[]
    return {bytes:res.reduce((n,f)=>n+f.transferSize,0),maps:res.filter(f=>f.name.includes('/maps/')).map(f=>f.name.split('/').pop()),ready:Math.round(performance.now())}
  })
  console.log('Solar cold overview',metrics)
  expect(metrics.bytes).toBeLessThan(4*1024*1024)
  expect(metrics.bytes).toBeGreaterThan(0)
  expect(metrics.maps.sort()).toEqual(['2k_earth_daymap.jpg','2k_mars.jpg','2k_saturn.jpg'])
  await expect(canvas).toHaveCount(1)
  const paused=await earth.getAttribute('style')
  await capture(page,'desktop')
  await audit(page)
  expect(await earth.getAttribute('style')).toBe(paused)
  const view=page.getByRole('group',{name:'Solar system camera'})
  await view.focus()
  const original=await canvas.getAttribute('data-pose')
  await page.keyboard.press('ArrowLeft')
  await expect(canvas).not.toHaveAttribute('data-pose',original!)
  for(const [i,name] of planets.entries()){
    await page.keyboard.press(String(i+1))
    await expect(button(page,name)).toHaveAttribute('aria-pressed','true')
    await expect(page.getByRole('heading',{name,exact:true})).toBeVisible()
  }
  await page.keyboard.press('6')
  await page.keyboard.press('f')
  await expect(canvas).toHaveAttribute('data-view','flight')
  await expect(canvas).toHaveAttribute('data-view','Saturn')
  await capture(page,'saturn')
  await button(page,'Reset system').click()
  await expect(canvas).toHaveAttribute('data-view','overview')
  await expect(button(page,'Earth')).toHaveAttribute('aria-pressed','true')
  await expect(page.getByLabel('Speed')).toHaveValue('1')
  await expect(canvas).toHaveAttribute('data-pose',original!)
  await page.getByLabel('Quality').selectOption('Low')
  await page.getByLabel('Labels').uncheck()
  await expect(earth).toBeHidden()
  await page.getByLabel('Orbits').uncheck()
  await expect(page.getByLabel('Orbits')).not.toBeChecked()
  expect(external).toEqual([])
  expect(errors).toEqual([])
})

test.describe('touch controls',()=>{
  test.use({hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'})
  test('mobile overview and instant focus with reduced motion',async({page})=>{
    await page.goto('/explore')
    const canvas=page.locator('canvas')
    await expect(canvas).toHaveAttribute('data-view','overview')
    await expect(button(page,'Play')).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(1)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390)
    await audit(page)
    await capture(page,'mobile')
    const initial=await canvas.getAttribute('data-pose')
    const cdp=await page.context().newCDPSession(page)
    const touch=(type:'touchStart'|'touchMove'|'touchEnd',xs:number[])=>cdp.send('Input.dispatchTouchEvent',{
      type,touchPoints:xs.map((x,id)=>({x,y:290,id})),
    })
    await touch('touchStart',[180])
    await touch('touchMove',[230])
    await touch('touchEnd',[])
    await expect(canvas).not.toHaveAttribute('data-pose',initial!)
    const distance=async()=>Math.hypot(...(await canvas.getAttribute('data-pose'))!.split(',').map(Number))
    const start=await distance()
    await touch('touchStart',[140,230])
    await touch('touchMove',[110,260])
    await touch('touchEnd',[])
    await expect.poll(distance).toBeLessThan(start)
    await button(page,'Jupiter').tap()
    await button(page,'Focus').tap()
    await expect(canvas).toHaveAttribute('data-view','Jupiter')
    const pose=await canvas.getAttribute('data-pose')
    await button(page,'Zoom in').tap()
    await expect(canvas).not.toHaveAttribute('data-pose',pose!)
    await button(page,'Overview').tap()
    await expect(canvas).toHaveAttribute('data-view','overview')
    await page.setViewportSize({width:320,height:640})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320)
  })
})

test('WebGL unavailable retains the static diagram, sources and all planets',async({page})=>{
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(type:string,...args:unknown[]){
      return type.includes('webgl')?null:Reflect.apply(get,this,[type,...args])
    }})
  })
  await page.goto('/explore')
  await expect(page.getByText(/3D is unavailable/)).toBeVisible()
  await expect(page.getByRole('img',{name:/Static diagram/})).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
  for(const name of planets){
    await button(page,name).click()
    await expect(page.getByRole('heading',{name,exact:true})).toBeVisible()
  }
  await expect(page.getByText('49,528 km')).toBeVisible()
  await audit(page)
})
