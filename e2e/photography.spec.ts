import {test,expect,type Page} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {readFile} from 'node:fs/promises'

test.use({reducedMotion:'reduce'})
const evidence=process.env.PHOTO_EVIDENCE
const button=(page:Page,name:string)=>page.getByRole('button',{name,exact:true})
async function audit(page:Page){
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
}
async function capture(page:Page,name:string){
  await page.evaluate(()=>document.fonts.ready)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width)
  if(evidence)await page.screenshot({path:'docs/photography/'+name+'.png',fullPage:true})
}
async function visit(page:Page){

  await page.goto('/capture')
  await expect(button(page,'Take photo')).toBeEnabled()
  await expect(page.locator('canvas')).toHaveCount(1)
  const bytes=await page.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
    .reduce((sum,item)=>sum+(item as PerformanceResourceTiming).transferSize,0))
  console.log('Camera',page.viewportSize(),bytes)
  expect(bytes).toBeGreaterThan(0)
  expect(bytes).toBeLessThan(4*1024*1024)
}
async function shoot(page:Page,name:string,width:number,height:number){
  const canvas=page.locator('canvas')
  const state=()=>canvas.evaluate((c:HTMLCanvasElement)=>[c.width,c.height,c.dataset.pose])
  await expect.poll(()=>canvas.evaluate((c:HTMLCanvasElement)=>c.width/c.height)).toBeCloseTo(width/height,1)
  const before=await state()
  await button(page,'Take photo').click()
  const link=page.getByRole('link',{name:'Download PNG'})
  // Wait for GPU readback, PNG encoding and the IndexedDB transaction to finish.
  await expect(button(page,'Take photo')).toBeEnabled({timeout:15000})
  await expect(link).toBeVisible()
  const download=page.waitForEvent('download')
  await link.click()
  const file=await download
  const bytes=await readFile(await file.path())
  expect(bytes.readUInt32BE(0)).toBe(0x89504e47)
  expect([bytes.readUInt32BE(16),bytes.readUInt32BE(20)]).toEqual([width,height])
  expect(bytes.includes(Buffer.from(name==='saturn'?'CC BY 4.0':'AETHER'))).toBeTruthy()
  expect(bytes.length).toBeGreaterThan(30000)
  expect(await state()).toEqual(before)
  if(evidence&&name!=='plain')await file.saveAs('docs/photography/'+name+'.png')
  return bytes
}
test('clean PNGs, profiles, guides, gallery and restoration',async({page})=>{
  test.setTimeout(60000)
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.setViewportSize({width:1440,height:900})
  await visit(page)
  await capture(page,'desktop')
  await audit(page)
  await page.getByLabel('Thirds').check()
  await page.getByLabel('Guides').check()
  const first=await shoot(page,'saturn',1920,1080)
  await page.getByLabel('Thirds').uncheck()
  await page.getByLabel('Guides').uncheck()
  expect((await shoot(page,'plain',1920,1080)).equals(first)).toBeTruthy()
  for(const name of ['Natural','Dramatic','Monochrome','Cinematic']){
    await button(page,name).click()
    await expect(button(page,name)).toHaveAttribute('aria-pressed','true')
  }
  await button(page,'Clean view').click()
  await page.keyboard.press('Escape')
  await page.getByLabel('Scene',{exact:true}).selectOption('Andromeda')
  await page.getByLabel('Frame',{exact:true}).selectOption('21:9')
  await page.getByLabel('Resolution').selectOption('High')
  await page.getByLabel('Roll',{exact:true}).press('ArrowRight')
  await expect(button(page,'Take photo')).toBeEnabled()
  await shoot(page,'andromeda',4032,1728)
  // These success messages are published after IndexedDB transaction completion.
  const status=page.getByRole('status')
  await expect(status).toHaveText('Saved to this browser.')
  await capture(page,'gallery')
  await page.reload()
  const card=page.locator('.prints button').first()
  await expect(card).toContainText('Andromeda')
  await card.click()
  await audit(page)
  await page.getByLabel('Title',{exact:true}).fill('Blue spiral')
  await button(page,'Rename').click()
  await expect(status).toHaveText('Photograph renamed.')
  await expect(card).toContainText('Blue spiral')
  await page.reload()
  await expect(card).toContainText('Blue spiral')
  await card.click()
  await button(page,'Delete').click()
  await button(page,'Confirm delete').click()
  await expect(status).toHaveText('Photograph deleted.')
  await expect(page.locator('.prints button')).toHaveCount(2)
  await page.reload()
  await expect(page.locator('.prints button')).toHaveCount(2)
  await expect(page.locator('.prints')).not.toContainText('Blue spiral')
  expect(errors).toEqual([])
})
test.describe('touch',()=>{
  test.use({hasTouch:true,viewport:{width:390,height:844}})
  test('phone framing and zoom',async({page})=>{
    await visit(page)
    await page.getByLabel('Scene',{exact:true}).selectOption('Orion')
    await page.getByLabel('Frame',{exact:true}).selectOption('9:16')
    await page.getByLabel('Thirds').check()
    const canvas=page.locator('canvas')
    const pose=await canvas.getAttribute('data-pose')
    await button(page,'Zoom in').tap()
    await expect(canvas).not.toHaveAttribute('data-pose',pose!)
    await page.evaluate(()=>window.scrollTo(0,0))
    await capture(page,'mobile')
    await audit(page)
    await shoot(page,'orion',1080,1920)
  })
})
test('scene handoffs',async({page})=>{
  test.setTimeout(60000)
  for(const [url,expected] of [['/explore?planet=mars','Mars'],['/explore/earth','Earth'],['/discover/m87','M87*'],['/create','Gas giant 3027'],['/simulate','Binary stars · Altair']]){
    await page.goto(url)
    if(url==='/create')await button(page,'Gas giant').click()
    if(url==='/simulate')await page.getByLabel('Experiment').selectOption('1')
    await expect(page.locator('canvas[data-pose]')).toHaveCount(1)
    await button(page,'Photograph').click()
    await expect(page).toHaveURL(/\/capture$/)
    await expect(page.getByLabel('Scene',{exact:true})).toHaveValue(expected)
    if(url==='/create')expect(await page.evaluate(()=>history.state.shot.planet.seed)).toBe(3027)
    if(url==='/simulate')expect(await page.evaluate(()=>history.state.shot.bodies.length)).toBe(2)
    await expect(button(page,'Take photo')).toBeEnabled()
    await expect(page.locator('canvas')).toHaveCount(1)
  }
})
test('encoding and storage failures retain camera and download',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,'indexedDB',{get(){throw Error('Denied')}}))
  await visit(page)
  await page.evaluate(()=>{
    const original=HTMLCanvasElement.prototype.toBlob
    HTMLCanvasElement.prototype.toBlob=function(callback){
      HTMLCanvasElement.prototype.toBlob=original
      callback(null)
    }
  })
  await button(page,'Take photo').click()
  await expect(page.getByText(/Export failed/)).toBeVisible()
  await page.getByLabel('Frame',{exact:true}).selectOption('1:1')
  await shoot(page,'square',1440,1440)
  await expect(page.getByText(/Gallery update failed/)).toBeVisible()
})
test('static reference and accessible gallery',async({page})=>{
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(type:string,...args:unknown[]){
      return type.includes('webgl')?null:Reflect.apply(get,this,[type,...args])
    }})
  })

  await page.goto('/capture')
  await expect(page.getByText(/3D unavailable/)).toBeVisible()
  await expect(button(page,'Take photo')).toBeDisabled()
  await audit(page)
})

test('GPU and quota failures, object URLs released after deletion',async({page})=>{
  await visit(page)
  await page.evaluate(()=>{
    const gl=WebGL2RenderingContext.prototype
    const original=gl.getParameter
    gl.getParameter=function(p:number){
      if(p===this.MAX_RENDERBUFFER_SIZE){
        gl.getParameter=original
        return 512
      }
      return original.call(this,p)
    }
  })
  await button(page,'Take photo').click()
  await expect(page.getByText(/Export failed/)).toBeVisible()
  await page.evaluate(()=>{
    const original=IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put=function(){
      IDBObjectStore.prototype.put=original
      throw new DOMException('No space','QuotaExceededError')
    }
  })
  await button(page,'Take photo').click()
  await expect(page.getByText(/Gallery update failed/)).toBeVisible()
  const download=page.getByRole('link',{name:'Download PNG'})
  await expect(download).toBeVisible()
  const url=await download.getAttribute('href')
  await button(page,'Take photo').click()
  const card=page.locator('.prints button')
  await expect(card).toHaveCount(1)
  const thumbnail=await card.locator('img').getAttribute('src')
  await card.click()
  await button(page,'Delete').click()
  await button(page,'Confirm delete').click()
  await expect(card).toHaveCount(0)
  for(const link of [url,thumbnail]){
    expect(link).toMatch(/^blob:/)
    expect(await page.evaluate(async src=>fetch(src!).then(()=>true,()=>false),link)).toBe(false)
  }
})
