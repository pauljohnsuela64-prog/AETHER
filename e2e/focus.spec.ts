import {chromium, expect, test} from '@playwright/test'
import {execFileSync} from 'node:child_process'
import {mkdirSync,appendFileSync} from 'node:fs'
import {installProbe} from './timer'

const dir='docs/stability'
const ac=()=>execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',
  'Add-Type -AssemblyName System.Windows.Forms; $p=[System.Windows.Forms.SystemInformation]::PowerStatus.PowerLineStatus.ToString(); $t=(Get-Counter "\\Thermal Zone Information(*)\\High Precision Temperature" -ErrorAction SilentlyContinue).CounterSamples.CookedValue; "$p $t"'
],{encoding:'utf8'}).trim()

const scheduling=process.env.FOCUS32==='schedule'
const variants:Record<string,[string,string]>={
  base:['anisotropy=4','anisotropy=4'],
  x1:['anisotropy=4','anisotropy=1'],
  x2:['anisotropy=4','anisotropy=2'],
  bilinear:['anisotropy=4','anisotropy=1,a.minFilter=1006'],
  constant:['texture2D(dayMap,tex).rgb','vec3(.5)'],
  unlit:['gl_FragColor=vec4(col,1.);','gl_FragColor=vec4(texture2D(dayMap,tex).rgb,1.);'],
  native:['dpr:.8','dpr:1'],
  noMSAA:['antialias:!0','antialias:!1']
}
test('interleaved Intel diagnostic blocks',async()=>{
  test.skip(!process.env.FOCUS32)
  test.setTimeout(1800000)
  mkdirSync(dir,{recursive:true})
  const browser=await chromium.launch({channel:'chrome',args:['--force-low-power-gpu','--force_low_power_gpu']})
  const plan=()=>execFileSync('powercfg.exe',['/getactivescheme'],{encoding:'utf8'}).trim()
  const expected=plan()
  let adapter=''
  try{
    for(let round=1;round<=3;round++){
      const cases=scheduling?['Low/base','Low/skip','Low/native']:['Low/base','Low/x1','Low/bilinear','Low/x2','Low/constant','Low/unlit','Low/native','Low/noMSAA','Medium/base','Medium/x2','High/base']
      if(round===2) cases.reverse()
      if(round===3) cases.push(...cases.splice(0,scheduling?1:5))
      for(const id of cases){
        const [quality,variant]=id.split('/')
        const thermal=ac()
        expect(thermal).toContain('Online')
        expect(plan()).toBe(expected)
        await new Promise(resolve=>setTimeout(resolve,2000))
        const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1,reducedMotion:'reduce'})
        const errors:string[]=[]
        page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/'))errors.push(r.url())})
        page.on('pageerror',e=>errors.push(e.message))
        if(!scheduling) await page.addInitScript(installProbe)
        if(variant==='skip') await page.addInitScript(()=>{
          const proto=WebGL2RenderingContext.prototype
          proto.drawElements=()=>{}
          proto.drawArrays=()=>{}
        })
        await page.route('**/Playground-*.js',async route=>{
          const response=await route.fetch()
          const body=await response.text()
          const [a,b]=variants[variant]??variants.base
          expect(body).toContain(a)
          await route.fulfill({response,body:body.replace(a,b)})
        })
        await page.goto('http://127.0.0.1:4173/engine?profile&body=Mars&quality='+quality)
        await expect(page.locator('canvas[data-stage="ready"][data-metrics]')).toBeVisible({timeout:15000})
        const gpu=await page.evaluate(()=>{
          const gl=document.querySelector('canvas')!.getContext('webgl2')!
          return String(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')!.UNMASKED_RENDERER_WEBGL))
        })
        expect(gpu).toContain('Intel(R) UHD')
        adapter ||= gpu
        expect(gpu).toBe(adapter)
        await page.getByRole('button',{name:'Play',exact:true}).click()
        await page.waitForTimeout(3000)
        const result=await page.evaluate(async scheduling=>{
          const el=document.querySelector('canvas')!
          const times:number[]=[]
          let token:number
          function frame(t:number){times.push(t);token=requestAnimationFrame(frame)}
          token=requestAnimationFrame(frame)
          performance.clearMarks('engine-frame')
          const tick=setInterval(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'})),500)
          await new Promise(r=>setTimeout(r,6000))
          cancelAnimationFrame(token)
          clearInterval(tick)
          const marks=performance.getEntriesByName('engine-frame').map(m=>m.startTime)
          const diff=(ts:number[])=>ts.slice(1).map((v,i)=>Math.round((v-ts[i])*1000))
          const probe=scheduling?{data:{surface:[]},disjoint:0,pending:0}:await (window as unknown as {probe:()=>Promise<{data:Record<string,number[]>,disjoint:number,pending:number}>}).probe()
          return {frames:diff(marks),raf:diff(times),probe,width:el.width,metrics:JSON.parse(el.dataset.metrics!)}
        },scheduling)
        await page.close()
        const row={round,id,gpu,thermal,plan:expected,browser:browser.version(),at:new Date(),errors,...result}
        appendFileSync(dir+(scheduling?'/schedule.jsonl':'/focus.jsonl'),JSON.stringify(row)+'\n')
        const q=(v:number[],p:number)=>[...v].sort((a,b)=>a-b)[Math.ceil(v.length*p)-1]
        console.log(round,id,thermal,q(result.frames,.95)/1000,scheduling?q(result.raf,.95)/1000:q(result.probe.data.surface,.5))
        expect(errors).toEqual([])
      }
    }
  }finally{await browser.close()}
})
