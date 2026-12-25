import {chromium, expect, test} from '@playwright/test'
import {execFileSync} from 'node:child_process'
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {bodies, qualities} from '../src/engine/catalog'

const mode=process.env.STABILITY32
const baseline=process.env.BASELINE32
const matrix=process.env.MATRIX
const dir=mode?'docs/stability':'docs/optimization'
const ac=()=>execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',
  'Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.SystemInformation]::PowerStatus.PowerLineStatus.ToString()'
],{encoding:'utf8'}).trim()
function power(rtx:boolean) {
  const plan=execFileSync('powercfg.exe',['/getactivescheme'],{encoding:'utf8'}).trim()
  const nvidia=rtx?execFileSync('nvidia-smi',['--query-gpu=temperature.gpu,pstate,power.draw','--format=csv,noheader'],{encoding:'utf8'}).trim():undefined
  return {plan,line:ac(),nvidia}
}

test('controlled Windows GPU comparison',async ()=>{
  test.skip(!matrix&&!mode)
  if(mode && (!baseline||!['pilot','full','verify'].includes(mode))) throw Error('Set BASELINE32 to the old dist directory and STABILITY32 to pilot, full or verify')
  const label=mode||matrix
  if(!mode&&label!=='before' && label!=='after') throw Error('Use MATRIX=before or after')
  test.setTimeout(10800000)
  mkdirSync(dir,{recursive:true})
  for(const rtx of mode==='pilot'?[false]:mode==='verify'?[true]:[false,true]){
    const adapter=rtx?'rtx':'intel'
    const file=dir+'/'+label+'-'+adapter+'.json'
    const rows=existsSync(file)?JSON.parse(readFileSync(file,'utf8')):[]
    const reference=label==='after'?JSON.parse(readFileSync(dir+'/before-'+adapter+'.json','utf8')):null
    const flag=rtx?'--force-high-performance-gpu':'--force-low-power-gpu'
    const args=process.env.GPU_HINT==='both'?[flag,flag.replaceAll(/(?<=[a-z])-/g,'_')]:[flag]
    const browser=await chromium.launch({channel:'chrome',args})
    try {
      let index=0
      const targets=['Saturn-Adaptive','Mars-Low','Earth-Low','Saturn-Medium','Mars-High','Saturn-Low','Mars-Medium']
      for(const [width,height] of rtx||mode==='pilot'?[[1920,1080]]:[[1920,1080],[390,844]]){
        for(const body of bodies) for(const quality of qualities) for(let trial=1;trial<=(rtx?1:3);trial++){
          if(mode==='pilot'&&!targets.includes(body+'-'+quality)) continue
          const pair=mode?['baseline','candidate']:['current']
          if(mode&&trial%2===0) pair.reverse()
          for(const build of pair){
          const prior=reference?.[index]
          const key=[width,body,quality,trial].join('-')+(mode?'-'+build:'')
          if(index++<rows.length){
            expect(rows[index-1].key).toBe(key)
            continue
          }
          const start=power(rtx)
          const version=browser.version()
          const thermal=mode?execFileSync('powershell.exe',['-NoProfile','-Command',
            '(Get-Counter "\\Thermal Zone Information(*)\\High Precision Temperature").CounterSamples.CookedValue'],{encoding:'utf8'}).trim():undefined
          if(mode) await new Promise(r=>setTimeout(r,3000))
          const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'})
          if(mode){
            const root=build==='baseline'?baseline:'dist'
            await page.route('**/*',route=>{
              const path=new URL(route.request().url()).pathname
              if(path==='/engine') return route.fulfill({path:root+'/index.html'})
              if(/^\/assets\/[\w.-]+\.(js|css)$/.test(path)) return route.fulfill({path:root+path})
              return route.continue()
            })
          }
          const errors:string[]=[]
          page.on('pageerror',e=>errors.push(e.message))
          page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
          page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/')) errors.push(r.url())})
          await page.goto('http://127.0.0.1:4173/engine?profile&body='+body+'&quality='+quality)
          const canvas=page.locator('canvas[data-stage="ready"][data-metrics]')
          await expect(canvas).toBeVisible({timeout:20000})
          const gpu=await page.evaluate(()=>{
            const gl=document.querySelector('canvas')!.getContext('webgl2')!
            return String(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')!.UNMASKED_RENDERER_WEBGL))
          })
          expect(gpu).toContain(rtx?'RTX 4060':'Intel(R) UHD')
          if(mode&&rows.length){
            expect([gpu,version,start.plan,start.line]).toEqual([rows[0].gpu,rows[0].version,rows[0].start.plan,rows[0].start.line])
          }
          if(prior){
            expect([key,gpu,version,start.plan,start.line]).toEqual([prior.key,prior.gpu,prior.version,prior.start.plan,prior.start.line])
          }
          expect(start.line).toBe('Online')
          if(quality==='High' && trial===1 && !rtx){
            await page.screenshot({path:dir+'/'+label+(mode?'-'+build:'')+'-'+body+width+'.png',fullPage:true})
          }
          const cdp=await page.context().newCDPSession(page)
          await cdp.send('Performance.enable')
          await page.getByRole('button',{name:'Play',exact:true}).click()
          await page.waitForTimeout(5000)
          const read=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
          const before=await read()
          const result=await page.evaluate(async()=>{
            const el=document.querySelector('canvas')!
            const start=performance.now()
            const timeline:{ms:number,tier:string,width:number,height:number,triangles:number,calls:number,textures:number,geometries:number,programs:number}[]=[]
            function observe(){
              const m=JSON.parse(el.dataset.metrics!)
              const t=timeline.at(-1)
              if(!t||m.tier!==t.tier||el.width!==t.width||el.height!==t.height)
                timeline.push({ms:Math.round(performance.now()-start),tier:m.tier,width:el.width,height:el.height,triangles:m.triangles,calls:m.calls,textures:m.textures,geometries:m.geometries,programs:m.programs})
            }
            const watcher=new MutationObserver(observe)
            watcher.observe(el,{attributes:true,attributeFilter:['data-metrics']})
            observe()
            const long:number[]=[]
            const observer=new PerformanceObserver(list=>long.push(...list.getEntries().map(e=>e.duration)))
            observer.observe({type:'longtask'})
            performance.clearMarks('engine-frame')
            const tick=setInterval(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'})),500)
            await new Promise(resolve=>setTimeout(resolve,30000))
            clearInterval(tick)
            const marks=performance.getEntriesByName('engine-frame')
            watcher.disconnect()
            observer.disconnect()
            const times=marks.slice(1).map((m,i)=>m.startTime-marks[i].startTime)
            const resources=JSON.parse(el.dataset.metrics!)
            return {timeline,times,long,first:Number(el.dataset.started),resources}
          })
          const after=await read()
          await page.close()
          const end=power(rtx)
          const {times,...details}=result
          const sorted=[...times].sort((a,b)=>a-b)
          const percentile=(p:number)=>Number(sorted[Math.ceil(times.length*p)-1].toFixed(2))
          const fps=1000*times.length/times.reduce((a,b)=>a+b,0)
          const row={build,thermal,finished:new Date().toISOString(),key,width,height,body,quality,trial,gpu,version,flag,args,start,end,errors,
            median:percentile(.5),p95:percentile(.95),max:percentile(1),fps:+fps.toFixed(2),frames:times.length,
            taskMs:Math.round(1000*(after.TaskDuration-before.TaskDuration)),heapDelta:after.JSHeapUsedSize-before.JSHeapUsedSize,
            ...details,intervalsUs:times.map(t=>Math.round(t*1000))}
          rows.push(row)
          writeFileSync(file,JSON.stringify(rows)+'\n')
          console.log(label,adapter,key,row.median,row.p95,row.fps,row.timeline.length-1,end.line)
          expect(errors).toEqual([])
          expect(end.line).toBe(start.line)
          expect(end.plan).toBe(start.plan)
          }
        }
      }
    } finally {await browser.close()}
  }
})
