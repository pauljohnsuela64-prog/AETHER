import {test,expect} from '@playwright/test'
import {writeFileSync} from 'node:fs'
import {bodies,qualities,frameStats} from '../src/engine/catalog'

test('engine matrix across planets and presets',async ({browser})=>{
  test.skip(!process.env.ENGINE_PROFILE)
  const full=process.env.ENGINE_PROFILE==='full'
  test.setTimeout(4200000)
  const records:object[]=[]
  for(const [width,height] of [[1920,1080],[390,844]]){
    for(const body of bodies){
      for(const quality of full?qualities:['High']){
        for(let trial=1;trial<=(full?3:1);trial++){
          const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'})
          const errors:string[]=[]
          page.on('pageerror',e=>errors.push(e.message))
          page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
          await page.goto('/engine?profile&body='+body+'&quality='+quality)
          const canvas=page.locator('canvas[data-stage="ready"][data-metrics]')
          await expect(canvas).toBeVisible({timeout:20000})
          expect(errors).toEqual([])
          if(!full){
            await page.screenshot({path:'docs/engine/'+body+width+'.jpg',quality:93,fullPage:true})
          }
          await page.getByRole('button',{name:'Play',exact:true}).click()
          await page.waitForTimeout(full?5000:400)
          const result=await page.evaluate(async duration=>{
            const el=document.querySelector('canvas')!
            const gl=el.getContext('webgl2')!
            const ext=gl.getExtension('WEBGL_debug_renderer_info')
            const gpu=ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
            const bytes=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
              .reduce((sum,r)=>sum+(r as PerformanceResourceTiming).transferSize,0)
            performance.clearMarks('engine-frame')
            const tick=setInterval(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'})),500)
            await new Promise(resolve=>setTimeout(resolve,duration))
            clearInterval(tick)
            const marks=performance.getEntriesByName('engine-frame')
            const times=marks.slice(1).map((m,i)=>m.startTime-marks[i].startTime)
            return {times,gpu,bytes,first:Number(el.dataset.started),buffer:[el.width,el.height],
              resources:JSON.parse(el.dataset.metrics!)}
          },full?30000:1100)
          const {times,resources,...rest}=result
          expect(errors).toEqual([])
          expect(times.length).toBeGreaterThan(1)
          const record={width,height,body,quality,trial,...rest,...resources,...frameStats(times)}
          records.push(record)
          console.log(width,body,quality,trial,record.fps,record.p95,record.tier,record.textures)
          if(full) writeFileSync('docs/engine/results.json',JSON.stringify(records,null,2)+'\n')
          await page.close()
        }
      }
    }
  }
})
