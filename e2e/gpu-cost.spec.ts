import {chromium, test, expect} from '@playwright/test'
import {mkdirSync,writeFileSync} from 'node:fs'

import {installProbe} from './timer'

test('diagnose engine GPU costs',async()=>{
  const label=process.env.GPU_COST
  test.skip(!label)
  test.setTimeout(480000)
  const browser=await chromium.launch({channel:'chrome',args:['--force-low-power-gpu','--force_low_power_gpu']})
  const rows:object[]=[]
  mkdirSync('docs/optimization',{recursive:true})
  try{
    for(const body of ['Saturn','Earth','Mars']){
      for(const dpr of [1,.7,1]){
        const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:dpr,reducedMotion:'reduce'})
        await page.addInitScript(installProbe)
        await page.goto('http://127.0.0.1:4173/engine?profile&quality=High&body='+body)
        await expect(page.locator('canvas[data-metrics]')).toBeVisible({timeout:15000})
        const result=await page.evaluate(async()=>{
          const canvas=document.querySelector('canvas')!
          const gl=canvas.getContext('webgl2')!
          const gpu=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')!.UNMASKED_RENDERER_WEBGL)
          const run=(window as unknown as {probe:()=>Promise<{data:Record<string,number[]>,disjoint:number,pending:number}>}).probe
          const {data,disjoint,pending}=await run()
          const passes=Object.fromEntries(Object.entries(data).map(([name,times])=>{
            times.sort((a,b)=>a-b)
            return [name,{n:times.length,median:times[Math.floor(times.length/2)],p95:times[Math.ceil(times.length*.95)-1]}]
          }))
          return {gpu,buffer:[canvas.width,canvas.height],passes,disjoint,pending}
        })
        expect(result.gpu).toContain('Intel(R) UHD')
        console.log(body,dpr,JSON.stringify(result.passes))
        rows.push({body,dpr,...result})
        writeFileSync('docs/optimization/'+label+'-cost.json',JSON.stringify(rows,null,2)+'\n')
        await page.close()
      }
    }
  } finally {await browser.close()}
})
