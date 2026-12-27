import {expect,test,type Page} from '@playwright/test'

async function ready(page:Page){
  await expect(page.getByRole('status')).toHaveText(/Scene ready/,{timeout:15000})
  await expect(page.locator('canvas[data-stage="ready"]')).toBeVisible()
}

async function counters(page:Page){
  return page.locator('canvas').evaluate(el=>JSON.parse(el.dataset.metrics??'{}'))
}

const pose=(page:Page)=>page.locator('canvas').getAttribute('data-pose')

// Identical paused draws on hardware can vary by a color level before any input.
// Pin just the byte-exact comparison to software WebGL, keeping the real shaders.
const visualTest=test.extend({launchOptions:{args:['--use-angle=swiftshader']}})

visualTest('local shaders, directional lighting, keyboard and reduced motion',async ({page})=>{
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
  page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/')) errors.push(r.url())})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/engine?quality=High')
  await ready(page)
  await expect(page.getByRole('button',{name:'Play',exact:true})).toBeVisible()
  const original=await pose(page)
  const center=()=>page.screenshot({clip:{x:510,y:240,width:260,height:240}})
  const lit=await center()
  await page.keyboard.press('ArrowRight')
  await expect.poll(()=>pose(page)).not.toEqual(original)
  await page.keyboard.press('+')
  await page.keyboard.press('f')
  await expect.poll(()=>pose(page)).toEqual(original)
  await expect.poll(async()=>lit.equals(await center())).toBe(true)
  await page.getByRole('slider',{name:'Sun angle'}).press('Home')
  await expect.poll(async()=>lit.equals(await center())).toBe(false)
  const angle=page.getByRole('slider',{name:'Sun angle'})
  await angle.press('ArrowRight')
  await expect(angle).toHaveValue('1')
  await expect.poll(()=>pose(page)).toEqual(original)
  if(process.env.ENGINE_EVIDENCE) await page.screenshot({path:'docs/engine/night.jpg',quality:95})
  await page.getByRole('button',{name:'Play',exact:true}).click()
  const prior=await center()
  await expect.poll(async()=>prior.equals(await center())).toBe(false)
  await page.keyboard.press('ArrowUp')
  const offset=await pose(page)
  await page.keyboard.press('f')
  await expect.poll(()=>pose(page)).not.toEqual(offset)
  await expect.poll(()=>pose(page)).toEqual(original)
  expect(errors).toEqual([])
})

test('switch scenes five times without retained GPU objects or refetches',async ({page})=>{
  test.setTimeout(120000)
  const maps:string[]=[]
  page.on('request',r=>{if(r.url().includes('/maps/')) maps.push(r.url())})
  await page.goto('/engine?quality=Medium')
  await ready(page)
  await expect.poll(async()=>(await counters(page)).textures).toBe(3)
  const baseline=await counters(page)
  const canvas=await page.locator('canvas').elementHandle()
  for(let cycle=0;cycle<5;cycle++){
    for(const [name,textures,geometries] of [['Mars',1,3],['Saturn',1,4],['Earth',3,4]] as const){
      await page.getByRole('button',{name,exact:true}).click()
      await ready(page)
      await expect.poll(()=>counters(page),{timeout:10000}).toMatchObject({textures,geometries})
    }
    const stats=await counters(page)
    console.log('Round trip',cycle+1,stats.textures,stats.geometries,stats.programs)
    expect(stats.programs).toBeLessThanOrEqual(baseline.programs)
    expect(await canvas?.evaluate(el=>el===document.querySelector('canvas'))).toBe(true)
  }
  expect(maps.length).toBe(5)
  expect(new Set(maps).size).toBe(5)
  for(const quality of ['High','Low','Medium']){
    await page.getByLabel('Quality').selectOption(quality)
    await expect.poll(()=>counters(page)).toMatchObject({tier:quality,textures:3,geometries:4})
  }
})

test('recover WebGL on the same canvas and continue switching',async ({page})=>{
  await page.goto('/engine')
  await ready(page)
  const canvas=page.locator('canvas')
  await canvas.evaluate(el=>{
    const extension=(el as HTMLCanvasElement).getContext('webgl2')!.getExtension('WEBGL_lose_context')!
    extension.loseContext()
    el.addEventListener('restore-for-test',()=>extension.restoreContext(),{once:true})
  })
  await expect(page.getByRole('alert')).toContainText('Graphics interrupted')
  await canvas.dispatchEvent('restore-for-test')
  await ready(page)
  await page.keyboard.press('3')
  await expect(page.getByRole('heading',{name:'Saturn'})).toBeVisible()
  await expect.poll(()=>counters(page)).toMatchObject({textures:1,geometries:4})
})

test('WebGL unavailable leaves readable details and a working retry',async ({page})=>{
  await page.addInitScript(()=>{
    const original=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=()=>null
    window.addEventListener('enable-gl',()=>HTMLCanvasElement.prototype.getContext=original)
  })
  await page.goto('/engine')
  await expect(page.getByRole('alert')).toContainText('3D unavailable')
  await page.getByRole('button',{name:'Mars'}).click()
  await expect(page.getByRole('heading',{name:'Mars'})).toBeVisible()
  await page.evaluate(()=>window.dispatchEvent(new Event('enable-gl')))
  await page.getByRole('button',{name:'Retry rendering'}).click()
  await ready(page)
})

test('progressive Earth maps, failed download and recovery',async ({page})=>{
  let release!:()=>void
  const held=new Promise<void>(r=>{release=r})
  await page.route('**/2k_earth_nightmap.jpg',async route=>{
    await held
    await route.abort()
  },{times:1})
  await page.goto('/engine',{waitUntil:'domcontentloaded'})
  await expect(page.locator('canvas[data-stage="surface"]')).toHaveCount(1)
  release()
  await expect(page.getByRole('alert')).toContainText('3D unavailable')
  await page.getByText('Retry rendering').click()
  await ready(page)
})

test.describe('touch viewport',()=>{
  test.use({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'})
  test('touch orbit, pinch, focus, planet selection and resize',async ({page})=>{
    await page.goto('/engine?quality=High')
    await ready(page)
    const original=await pose(page)
    const cdp=await page.context().newCDPSession(page)
    const touch=(type:'touchStart'|'touchMove'|'touchEnd',xs:number[])=>cdp.send('Input.dispatchTouchEvent',{
      type,touchPoints:xs.map((x,id)=>({x,y:345,id})),
    })
    await touch('touchStart',[180])
    await touch('touchMove',[245])
    await touch('touchEnd',[])
    await expect.poll(()=>pose(page)).not.toEqual(original)
    const distance=async()=>Math.hypot(...(await pose(page))!.split(',').map(Number))
    const before=await distance()
    await touch('touchStart',[150,240])
    await touch('touchMove',[120,270])
    await touch('touchEnd',[])
    await expect.poll(distance).toBeLessThan(before)
    await page.getByRole('button',{name:'Focus',exact:true}).tap()
    await expect.poll(()=>pose(page)).toEqual(original)
    await page.getByRole('button',{name:'Saturn'}).tap()
    await ready(page)
    for(const width of [320,768,1280,390]){
      await page.setViewportSize({width,height:844})
      await expect.poll(()=>page.locator('canvas').evaluate(el=>(el as HTMLCanvasElement).width)).toBe(width)
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width)
    }
  })
})

test('shell transfer and preferences remain isolated from 3D',async ({page})=>{
  const requests:string[]=[]
  page.on('request',r=>requests.push(r.url()))
  await page.goto('/')
  const transferred=await page.evaluate(async()=>{
    await document.fonts.ready
    const resources=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
    return resources.reduce((sum,e)=>sum+(e as PerformanceResourceTiming).transferSize,0)
  })
  console.log('Shell bytes',transferred)
  expect(transferred).toBeGreaterThan(0)
  expect(transferred).toBeLessThanOrEqual(150*1024)
  expect(requests.some(url=>/OrbitControls|Playground|Laboratory|\/maps\//.test(url))).toBe(false)
  await page.getByRole('button',{name:'Display preferences'}).click()
  await page.getByLabel('Reduce motion').check()
  await page.getByLabel('Higher contrast').check()
  await page.getByText('Done').click()
  await page.getByRole('link',{name:'Engine playground'}).click()
  await ready(page)
  await expect(page.locator('main')).toHaveAttribute('data-contrast','true')
  await expect(page.getByRole('button',{name:'Play',exact:true})).toBeVisible()
  await page.getByRole('link',{name:'Aether design system'}).click()
  await expect(page.locator('canvas')).toHaveCount(0)
})

