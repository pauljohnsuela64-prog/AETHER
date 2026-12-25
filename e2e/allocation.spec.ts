import {chromium,expect,test} from '@playwright/test'
import {mkdirSync,writeFileSync} from 'node:fs'

function instrument(){
  const gl=WebGL2RenderingContext.prototype
  const counts:Record<string,number>={}
  for(const name of ['createTexture','deleteTexture','texStorage2D','texSubImage2D','bufferData','deleteBuffer','createProgram','deleteProgram'] as const){
    const fn=gl[name]
    Object.defineProperty(gl,name,{value:function(...args:unknown[]){
      counts[name]=(counts[name]??0)+1
      return Reflect.apply(fn,this,args)
    }})
  }
  const toFixed=Number.prototype.toFixed
  Number.prototype.toFixed=function(n){
    if(n===3) counts.formats=(counts.formats??0)+1
    return toFixed.call(this,n)
  }
  Object.assign(window,{counts})
}

test('allocation and frame scheduling probe',async()=>{
  const label=process.env.GPU_COST
  test.skip(!label)
  test.setTimeout(240000)
  mkdirSync('docs/optimization',{recursive:true})
  const browser=await chromium.launch({channel:'chrome',args:['--force-low-power-gpu','--force_low_power_gpu']})
  const rows:object[]=[]
  try{
    for(const body of ['Earth','Saturn']){
      const page=await browser.newPage({viewport:{width:1920,height:1080},reducedMotion:'reduce'})
      await page.addInitScript(instrument)
      await page.goto('http://127.0.0.1:4173/engine?profile&quality=High&body='+body)
      await expect(page.locator('canvas[data-metrics]')).toBeVisible({timeout:20000})
      const gpu=await page.evaluate(()=>{
        const gl=document.querySelector('canvas')!.getContext('webgl2')!
        return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')!.UNMASKED_RENDERER_WEBGL)
      })
      expect(gpu).toContain('Intel(R) UHD')
      for(const mode of ['steady','switch','steady']){
        const result=await page.evaluate(async mode=>{
          const counters=(window as unknown as {counts:Record<string,number>}).counts
          const select=document.querySelector('select')!
          for(const key of Object.keys(counters)) counters[key]=0
          const tasks:number[]=[]
          const obs=new PerformanceObserver(list=>tasks.push(...list.getEntries().map(e=>e.duration)))
          obs.observe({type:'longtask'})
          performance.clearMarks('engine-frame')
          for(let i=0;i<6;i++){
            if(mode==='switch'){
              select.value=i%2?'High':'Medium'
              select.dispatchEvent(new Event('change',{bubbles:true}))
            }
            await new Promise(r=>setTimeout(r,1100))
          }
          obs.disconnect()
          const frames=performance.getEntriesByName('engine-frame')
          const dt=frames.slice(1).map((e,i)=>e.startTime-frames[i].startTime).sort((a,b)=>a-b)
          return {counts:{...counters},tasks,frames:frames.length,median:dt[Math.floor(dt.length/2)],
            p95:dt[Math.ceil(dt.length*.95)-1],max:dt.at(-1)}
        },mode)
        rows.push({body,mode,gpu,...result})
        console.log(body,mode,JSON.stringify(result))
        writeFileSync('docs/optimization/'+label+'-allocation.json',JSON.stringify(rows,null,2)+'\n')
      }
      await page.close()
    }
  } finally{await browser.close()}
})
