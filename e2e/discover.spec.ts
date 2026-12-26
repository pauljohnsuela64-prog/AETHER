import {expect,test,type Page} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function audit(page:Page){
  const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
}
async function capture(page:Page,name:string){
  await page.evaluate(()=>document.fonts.ready)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width)
  if(process.env.DEEP_EVIDENCE)await page.screenshot({path:'docs/discover/'+name+'.png',fullPage:true})
}
async function transfer(page:Page,label:string){
  const bytes=await page.evaluate(()=>{
    const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')] as PerformanceResourceTiming[]
    return entries.reduce((sum,e)=>sum+e.transferSize,0)
  })
  console.log('Discover',label,bytes)
  expect(bytes).toBeGreaterThan(0)
  expect(bytes).toBeLessThan(4*1024*1024)
}
test('catalog filters, keyboard links and four illustrated categories',async({page})=>{
  await page.setViewportSize({width:1440,height:960})
  await page.emulateMedia({reducedMotion:'reduce'})
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/'))errors.push(r.url())})
  await page.goto('/discover')
  const links=page.locator('.atlas a')
  await expect(links).toHaveCount(8)
  await page.waitForFunction(()=>[...document.images].length===8&&[...document.images].every(img=>img.naturalWidth>0))
  await expect(page.locator('canvas')).toHaveCount(0)
  await capture(page,'catalog')
  await transfer(page,'catalog')
  for(const category of ['Galaxies','Nebulae','Black holes','Star clusters']){
    await page.getByRole('button',{name:category}).press('Enter')
    await expect(links).toHaveCount(2)
  }
  await page.getByRole('button',{name:'All',exact:true}).click()
  await expect(links).toHaveCount(8)
  const urls=await links.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')!))
  await links.first().press('Enter')
  const canvas=page.locator('canvas')
  for(const [i,url] of urls.entries()){
    if(i)await page.goto(url)
    await expect(canvas).toHaveAttribute('data-view','ready')
    await expect(canvas).toHaveCount(1)
    await expect(page.getByRole('link',{name:/NASA Science/})).toHaveAttribute('href',/^https:\/\/science.nasa.gov\//)
    await expect(page.getByRole('button',{name:'Play',exact:true})).toBeVisible()
    if([0,3,4,7].includes(i))await capture(page,url.split('/').pop()!)
  }
  expect(errors).toEqual([])
})

test('cold black hole, animating disk, lensing, camera, accessibility and context loss',async({page})=>{
  await page.goto('/discover/m87')
  const canvas=page.locator('canvas')
  await expect(canvas).toHaveAttribute('data-view','ready')
  await transfer(page,'M87*')
  const camera=page.getByRole('group',{name:'M87* camera'})
  await camera.press('Space')
  await expect(page.getByRole('button',{name:'Play',exact:true})).toBeVisible()
  await audit(page)
  const disk=await canvas.screenshot()
  await page.getByLabel('Lensing').uncheck()
  await expect.poll(async()=>disk.equals(await canvas.screenshot())).toBe(false)
  const flat=await canvas.screenshot()
  await camera.press('Space')
  await expect.poll(async()=>flat.equals(await canvas.screenshot())).toBe(false)
  const initial=await canvas.getAttribute('data-pose')
  await camera.press('ArrowRight')
  await expect(canvas).not.toHaveAttribute('data-pose',initial!)
  await camera.press('f')
  await expect(canvas).toHaveAttribute('data-view','flight')
  await expect(canvas).toHaveAttribute('data-view','ready')
  await camera.press('r')
  await expect(canvas).toHaveAttribute('data-pose',initial!)
  await canvas.evaluate(c=>c.dispatchEvent(new Event('webglcontextlost')))
  await expect(page.getByText('Static illustration')).toBeVisible()
  await expect(canvas).toHaveCount(0)
})

test.describe('mobile',()=>{
  test.use({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'})
  test('tap, orbit, zoom, focus and responsive controls',async({page})=>{
    await page.goto('/discover/orion')
    const canvas=page.locator('canvas')
    await expect(canvas).toHaveAttribute('data-view','ready')
    await transfer(page,'Orion mobile')
    await capture(page,'mobile-orion')
    await audit(page)
    const pose=await canvas.getAttribute('data-pose')
    const client=await page.context().newCDPSession(page)
    for(const [type,x] of [['touchStart',140],['touchMove',212],['touchEnd',0]] as const){
      await client.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y:280}]:[]})
    }
    await expect(canvas).not.toHaveAttribute('data-pose',pose!)
    const distance=async()=>Math.hypot(...(await canvas.getAttribute('data-pose'))!.split(',').map(Number))
    const original=await distance()
    for(const [type,xs] of [['touchStart',[140,230]],['touchMove',[110,260]],['touchEnd',[]]] as const){
      await client.send('Input.dispatchTouchEvent',{type,touchPoints:xs.map((x,id)=>({x,y:280,id}))})
    }
    await expect.poll(distance).toBeLessThan(original)
    const moved=await canvas.getAttribute('data-pose')
    await page.getByRole('button',{name:'Zoom in'}).tap()
    await expect(canvas).not.toHaveAttribute('data-pose',moved!)
    await page.getByRole('button',{name:'Focus',exact:true}).tap()
    await expect(canvas).toHaveAttribute('data-view','ready')
    await expect.poll(distance).toBeLessThan(original*.6)
    await page.getByRole('button',{name:'Reset camera'}).tap()
    await expect(canvas).toHaveAttribute('data-pose',pose!)
    await page.getByText('← Discover').tap()
    await page.getByRole('button',{name:'Black holes'}).tap()
    await expect(page.locator('.atlas a')).toHaveCount(2)
    await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())))
    await capture(page,'mobile-catalog')
    await page.setViewportSize({width:320,height:640})
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320)
  })
})

test('WebGL unavailable retains local illustration, profile and navigation',async({page})=>{
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(type:string,...args:unknown[]){
      return type.includes('webgl')?null:Reflect.apply(get,this,[type,...args])
    }})
  })
  await page.goto('/discover/whirlpool')
  await expect(page.getByText('Static illustration')).toBeVisible()
  await expect(page.getByRole('img',{name:'Whirlpool illustration'})).toBeVisible()
  await expect(page.getByText(/31 million/)).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
  await audit(page)
  await page.getByText('Orion →').click()
  await expect(page.getByRole('heading',{name:'Orion'})).toBeVisible()
})
