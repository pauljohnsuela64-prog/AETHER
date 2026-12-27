import {expect,test} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for(const width of [390,1440]){
  test('home journey and cold shell '+width,async({page})=>{
    const errors:string[]=[]
    page.on('pageerror',error=>errors.push(error.message))
    const urls:string[]=[]
    page.on('request',request=>urls.push(request.url()))
    await page.setViewportSize({width,height:width===390?844:900})
    await page.goto('/')
    await page.evaluate(()=>document.fonts.ready)
    const metrics=await page.evaluate(()=>{
      const files=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')] as PerformanceResourceTiming[]
      return {bytes:files.reduce((n,f)=>n+f.transferSize,0),js:files.filter(f=>f.name.endsWith('.js')).reduce((n,f)=>n+f.encodedBodySize,0),width:document.documentElement.scrollWidth}
    })
    console.log('Homepage',width,metrics)
    expect(metrics.width).toBe(width)
    expect(metrics.bytes).toBeGreaterThan(0)
    expect(metrics.bytes).toBeLessThanOrEqual(150*1024)
    expect(metrics.js).toBeLessThanOrEqual(100*1024)
    expect(urls.filter(url=>/fiber|Planet-|Orbit-|maps\/|andromeda/.test(url))).toEqual([])
    await expect(page.locator('canvas')).toHaveCount(0)
    const capture=async(name:string)=>{
      if(process.env.HOME_EVIDENCE)await page.screenshot({path:'docs/home/'+name+'-'+width+'.png'})
    }
    await capture('hero')
    await page.keyboard.press('Tab')
    await expect(page.getByText('Skip to content')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('main')).toBeFocused()
    const begin=page.getByRole('link',{name:'Begin journey'})
    await begin.focus()
    await begin.press('Enter')
    await expect(page.locator('#solar')).toBeFocused()
    await expect(page.locator('canvas[data-stage=ready]')).toHaveCount(1)
    await expect(page.locator('#solar')).toBeInViewport({ratio:.9})
    await page.mouse.move(55,90)
    await expect(page.locator('#solar')).toBeInViewport({ratio:.99})
    await capture('solar')
    await page.getByText('Beyond the Milky Way').click()
    await expect(page.locator('#deep')).toBeInViewport({ratio:.9})
    await page.locator('.galaxy img').evaluate((img:HTMLImageElement)=>img.decode())
    await expect(page.locator('.sky')).not.toBeInViewport()
    await capture('deep')
    await page.getByText('Find your path').click()
    await expect(page.locator('#paths')).toBeInViewport({ratio:.6})
    await expect.poll(()=>page.locator('#paths').evaluate(element=>Math.abs(element.getBoundingClientRect().top))).toBeLessThan(2)
    await capture('paths')
    const links=page.locator('#paths a')
    await expect(links).toHaveCount(6)
    for(const [i,path] of ['explore','discover','create','simulate','capture','observatory'].entries()){
      await expect(links.nth(i)).toHaveAttribute('href','/'+path)
      await expect(links.nth(i)).toContainText('Open now')
    }
    await expect(page.locator('canvas')).toHaveCount(1)
    const {violations}=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze()
    expect(violations.map(v=>[v.id,v.nodes.map(n=>n.target)])).toEqual([])
    expect(urls.filter(url=>!url.startsWith('http://127.0.0.1:4173/'))).toEqual([])
    expect(errors).toEqual([])
  })
}

for(const mode of ['reduced','unavailable']){
  test('static journey '+mode,async({page})=>{
    const errors:string[]=[]
    page.on('pageerror',error=>errors.push(error.message))
    if(mode==='reduced')await page.emulateMedia({reducedMotion:'reduce'})
    else await page.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      Object.defineProperty(HTMLCanvasElement.prototype,'getContext',{value:function(type:string,...args:unknown[]){
        return type.includes('webgl')?null:Reflect.apply(get,this,[type,...args])
      }})
    })
    await page.goto('/')
    await page.getByText('Begin journey').click()
    await expect(page.locator('#solar')).toBeInViewport({ratio:.9})
    await expect(page.locator('.saturn img')).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(0)
    await page.locator('#paths a').first().click()
    await expect(page.getByRole('heading',{name:'Explore'})).toBeVisible()
    expect(errors).toEqual([])
  })
}

test.describe('phone navigation',()=>{
  test.use({hasTouch:true,viewport:{width:375,height:812},reducedMotion:'reduce'})
  test('all gateways show availability and the final CTA opens the live engine',async({page})=>{
    for(const name of ['Explore','Discover','Create','Simulate','Capture','Observatory']){
      await page.goto('/#paths')
      await page.locator('#paths').getByRole('link',{name:new RegExp(name)}).tap()
      await expect(page.getByRole('heading',{name,exact:true})).toBeVisible()
      if(name==='Explore')await expect(page.getByRole('heading',{name:'Solar system'})).toBeVisible()
      else if(name==='Discover')await expect(page.locator('.atlas a')).toHaveCount(8)
      else if(name==='Simulate')await expect(page.getByText('Gravity laboratory')).toBeVisible()
      else if(name==='Create')await expect(page.getByText('Planet workshop')).toBeVisible()
      else if(name==='Observatory')await expect(page.getByRole('tab',{name:'Encyclopedia'})).toBeVisible()
      else await expect(page.getByText('Cosmic photography')).toBeVisible()
    }
    await page.goto('/')
    await page.getByRole('link',{name:'View Saturn in 3D'}).tap()
    await expect(page).toHaveURL(/engine\?body=Saturn$/)
    await expect(page.locator('canvas[data-stage=ready]')).toHaveCount(1)
  })
})
