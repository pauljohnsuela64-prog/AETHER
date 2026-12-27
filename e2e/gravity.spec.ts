import {expect,test,type Page} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import {names} from '../src/gravity/model'

test.use({reducedMotion:'reduce'})
async function audit(page:Page){
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
  expect(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
}
async function visit(page:Page){
  await page.goto('/simulate')
  await expect(page.locator('canvas[data-pose]')).toHaveCount(1)
  await page.evaluate(()=>document.fonts.ready)
  const bytes=await page.evaluate(()=>[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
    .reduce((sum,item)=>sum+(item as PerformanceResourceTiming).transferSize,0))
  console.log('Gravity',page.viewportSize(),bytes)
  expect(bytes).toBeGreaterThan(0)
  expect(bytes).toBeLessThan(1024*1024)
}
async function capture(page:Page,name:string){
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width)
  if(process.env.GRAVITY_EVIDENCE){
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
    await page.screenshot({path:'docs/gravity/'+name+'.png',fullPage:true})
  }
}
test('six experiments, time controls, camera, editing and reset',async({page})=>{
  test.setTimeout(60000)
  const errors:string[]=[]
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('pageerror',e=>errors.push(e.message))
  await page.setViewportSize({width:1440,height:900})
  await visit(page)
  const canvas=page.locator('canvas')
  for(const [i,label] of names.entries()){
    await page.getByLabel('Experiment').selectOption({label})
    await expect(page.getByText('Paused',{exact:true})).toBeVisible()
    await capture(page,'preset-'+i)
  }
  await audit(page)
  const pose=await canvas.getAttribute('data-pose')
  const view=page.getByRole('group',{name:'Gravity viewport'})
  await view.press('ArrowLeft')
  await expect(canvas).not.toHaveAttribute('data-pose',pose!)
  await view.press('.')
  await expect(page.getByText('0.0020 T')).toBeVisible()
  await page.getByText('Add body').click()
  const mass=page.getByLabel('Mass',{exact:true})
  await mass.fill('-1')
  await page.getByText('Apply changes').click()
  await expect(page.locator('input:invalid')).toHaveCount(1)
  await mass.fill('0.5')
  await page.getByLabel('VX',{exact:true}).fill('1')
  await page.getByText('Apply changes').click()
  await page.getByLabel('Selected body').selectOption('1')
  await page.getByLabel('Selected body').selectOption('2')
  await expect(mass).toHaveValue('0.5')
  await page.getByLabel('Track body').check()
  await page.getByLabel('Playback speed').selectOption('2')
  await view.press('Space')
  await expect(page.getByText('0.0020 T')).toHaveCount(0)
  await page.getByRole('button',{name:'Pause',exact:true}).click()
  await page.getByText('Remove',{exact:true}).click()
  await expect(page.getByText('Bodies · 1/16')).toBeVisible()
  await page.getByRole('button',{name:'Reset',exact:true}).click()
  await expect(page.getByText('0.0000 T')).toBeVisible()
  await expect(page.getByLabel('Track body')).not.toBeChecked()
  expect(errors).toEqual([])
})
test.describe('phone',()=>{
  test.use({hasTouch:true,viewport:{width:390,height:844}})
  test('touch and responsive layout',async({page})=>{
    await visit(page)
    await capture(page,'mobile')
    await audit(page)
    const canvas=page.locator('canvas')
    const pose=await canvas.getAttribute('data-pose')
    await page.getByLabel('Zoom in').tap()
    await expect(canvas).not.toHaveAttribute('data-pose',pose!)
    const cdp=await page.context().newCDPSession(page)
    const touch=(type:'touchStart'|'touchMove'|'touchEnd',xs:number[])=>cdp.send('Input.dispatchTouchEvent',{
      type,touchPoints:xs.map((x,id)=>({x,y:410,id})),
    })
    const zoomed=await canvas.getAttribute('data-pose')
    await touch('touchStart',[150])
    await touch('touchMove',[230])
    await touch('touchEnd',[])
    await expect(canvas).not.toHaveAttribute('data-pose',zoomed!)
    const distance=async()=>Math.hypot(...(await canvas.getAttribute('data-pose'))!.split(',').map(Number))
    const before=await distance()
    await touch('touchStart',[150,240])
    await touch('touchMove',[120,270])
    await touch('touchEnd',[])
    await expect.poll(distance).toBeLessThan(before)
    await page.getByText('Add body').tap()
    await expect(page.getByText('Bodies · 6/16')).toBeVisible()
    await page.setViewportSize({width:320,height:720})
    await page.evaluate(()=>window.scrollTo(0,0))
    await capture(page,'narrow')
  })
})
test('static projection without WebGL',async({page})=>{
  await page.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(type:string,...args:unknown[]){
      return type.includes('webgl')?null:Reflect.apply(get,this,[type,...args])
    }})
  })
  await page.goto('/simulate')
  await expect(page.getByText('Static view')).toBeVisible()
  await page.getByText('Step',{exact:true}).click()
  await expect(page.getByText('0.0020 T')).toBeVisible()
  await audit(page)
})
