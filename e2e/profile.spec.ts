import { test, expect } from '@playwright/test'
import { summarize } from '../src/experiments/study'

test('record visual evidence', async ({browser}) => {
  const full = process.env.STUDY === 'full'
  test.skip(!process.env.STUDY)
  test.setTimeout(850000)
  for (const [width,height] of [[1920,1080],[390,844]]) {
    for (const id of ['a','b','c']) {
      for (let run=1;run<=(full ? 3 : 1);run++) {
        const page = await browser.newPage({viewport:{width,height}, reducedMotion:'reduce'})
        page.on('pageerror',e => console.log(e.message))
        page.on('console',m => {if(m.type()==='error') console.log(m.text())})
        await page.goto('http://127.0.0.1:4173/experiments/'+id+'?profile')
        const canvas = page.locator('canvas[data-resources]')
        await expect(canvas).toBeVisible({timeout:20000})
        if(run===1) await page.screenshot({path:'docs/screens/'+id+width+'.jpg',quality:88})
        await page.getByText('Play').click()
        await page.waitForTimeout(full?5000:500)
        const result = await page.evaluate(async duration => {
          const marks = () => performance.getEntriesByName('orbit-frame').map(e=>e.startTime)
          const first = marks()[1]
          const start = performance.now()
          const timer = setInterval(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'})),500)
          await new Promise(resolve=>setTimeout(resolve,duration))
          clearInterval(timer)
          const frames = marks().filter(t=>t>=start)
          const el = document.querySelector('canvas')!
          const gl = el.getContext('webgl2')!
          const ext = gl.getExtension('WEBGL_debug_renderer_info')
          const gpu = ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
          const bytes = [...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
            .reduce((total,item)=>total+(item as PerformanceResourceTiming).transferSize,0)
          return {first:Math.round(first), bytes, gpu, resources:el.dataset.resources,
            times:frames.slice(1).map((t,i)=>t-frames[i])}
        },full?30000:1500)
        const {times,...other}=result
        console.log(JSON.stringify({width,id,run,...summarize(times),...other}))
        await page.close()
      }
    }
  }
})
