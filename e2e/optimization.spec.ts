import {expect,test} from '@playwright/test'

test.use({reducedMotion:'reduce'})

test('paused renderer sleeps, wakes on input and recovers on the same canvas',async({page})=>{
  await page.goto('/engine?profile')
  const canvas=page.locator('canvas[data-started]')
  await expect(canvas).toBeVisible()
  const frames=()=>page.evaluate(()=>performance.getEntriesByName('engine-frame').length)
  const idle=async()=>expect(await page.evaluate(async()=>{
    const frame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()))
    await frame()
    await frame()
    performance.clearMarks('engine-frame')
    for(let i=0;i<6;i++)await frame()
    return performance.getEntriesByName('engine-frame').length
  })).toBe(0)
  await idle()
  await page.keyboard.press('ArrowRight')
  await expect.poll(frames).toBeGreaterThan(0)
  await idle()
  await page.getByRole('slider',{name:'Sun angle'}).press('Home')
  await expect.poll(frames).toBeGreaterThan(0)
  await idle()
  await canvas.evaluate(el=>{
    const ext=(el as HTMLCanvasElement).getContext('webgl2')!.getExtension('WEBGL_lose_context')!
    el.addEventListener('recover',()=>ext.restoreContext(),{once:true})
    ext.loseContext()
  })
  await expect(page.getByRole('alert')).toContainText('Graphics interrupted')
  await canvas.dispatchEvent('recover')
  await expect(page.getByRole('status')).toContainText('Scene ready')
  await expect.poll(frames).toBeGreaterThan(0)
  await idle()
  await page.getByRole('button',{name:'Play',exact:true}).click()
  await expect.poll(frames).toBeGreaterThan(6)
  await page.getByRole('button',{name:'Pause',exact:true}).click()
  await idle()
})

test('small catalog skips hidden art and loads it when expanded',async({page})=>{
  const art=new Set<string>()
  page.on('request',r=>{if(r.url().endsWith('.jpg'))art.add(r.url())})
  await page.setViewportSize({width:390,height:844})
  await page.goto('/observatory')
  await expect(page.getByLabel('Choose object')).toBeVisible()
  await page.evaluate(()=>document.fonts.ready)
  await expect(page.getByRole('link',{name:'Visit Andromeda'})).toBeVisible()
  await page.locator('.obs-cover img').evaluate(el=>(el as HTMLImageElement).decode())
  expect([...art].map(url=>new URL(url).pathname)).toEqual(['/discover/andromeda.jpg'])
  await page.setViewportSize({width:1440,height:900})
  await expect.poll(()=>art.size).toBe(8)
  const row=page.getByRole('group',{name:'Catalog results'}).getByRole('button').first()
  const image=await row.locator('img').boundingBox()
  const arrow=await row.locator('svg').boundingBox()
  expect(image).toBeTruthy()
  expect(arrow).toBeTruthy()
  expect(arrow!.x).toBeGreaterThan(image!.x+image!.width)
  expect(arrow!.y).toBeGreaterThanOrEqual(image!.y)
  expect(arrow!.y+arrow!.height).toBeLessThanOrEqual(image!.y+image!.height)
})

test('production entry negotiates lossless compression and defers the library',async({page,request})=>{
  await page.goto('/')
  const entry=await page.locator('script[type=module]').getAttribute('src')
  const get=(encoding:string)=>request.get(entry!,{headers:{'Accept-Encoding':encoding}})
  const br=await get('br, gzip')
  const gzip=await get('gzip, br;q=0')
  expect(br.headers()['content-encoding']).toBe('br')
  expect(br.headers()['vary']).toMatch(/accept-encoding/i)
  expect(gzip.headers()['content-encoding']).toBe('gzip')
  expect((await br.body()).equals(await gzip.body())).toBe(true)
  expect(await br.text()).not.toContain('Add sample')
  const files=await page.evaluate(()=>performance.getEntriesByType('resource').map(e=>e.name))
  expect(files.some(url=>url.includes('Showcase'))).toBe(false)
  await page.getByRole('link',{name:'Design system',exact:true}).click()
  await expect(page.getByRole('tablist')).toBeVisible()
})

test('Earth shows the surface while its two detail maps load in parallel',async({page})=>{
  let release!:()=>void
  const held=new Promise<void>(resolve=>{release=resolve})
  const requests=new Set<string>()
  page.on('request',request=>{
    if(request.url().includes('/maps/'))requests.add(new URL(request.url()).pathname)
  })
  await page.route('**/2k_earth_clouds.jpg',async route=>{
    await held
    await route.continue()
  })
  try{
    await page.goto('/engine',{waitUntil:'domcontentloaded'})
    await expect(page.locator('canvas[data-stage=surface]')).toBeVisible()
    await expect.poll(()=>requests.has('/maps/2k_earth_nightmap.jpg')).toBe(true)
  }finally{release()}
  await expect(page.getByRole('status')).toContainText('Scene ready')
  expect(requests.size).toBe(3)
})
