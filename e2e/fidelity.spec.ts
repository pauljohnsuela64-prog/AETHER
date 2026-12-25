import {chromium,expect,test} from '@playwright/test'
import {readFileSync,writeFileSync} from 'node:fs'

test('compare paused High viewports with controlled reference images',async()=>{
  test.skip(!process.env.CHECK_HIGH)
  test.setTimeout(180000)
  const browser=await chromium.launch({channel:'chrome',args:['--force-low-power-gpu','--force_low_power_gpu']})
  const rows:object[]=[]
  try{
    for(const width of [1920,390]) for(const body of ['Earth','Mars','Saturn']){
      const height=width===1920?1080:844
      const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'})
      await page.goto('http://127.0.0.1:4173/engine?profile&quality=High&body='+body)
      await expect(page.locator('canvas[data-metrics]')).toBeVisible({timeout:20000})
      const before=readFileSync('docs/optimization/before-'+body+width+'.png')
      const current=await page.screenshot({fullPage:true})
      const result=await page.evaluate(async ({images,width})=>{
        const gl=document.querySelector('canvas')!.getContext('webgl2')!
        const gpu=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')!.UNMASKED_RENDERER_WEBGL)
        // Exclude live numbers, status text and controls, include the entire planet and rings.
        const [x,y,w,h]=width===1920?[405,120,1110,830]:[0,190,390,350]
        const pixels=await Promise.all(images.map(async source=>{
          const image=new Image()
          image.src='data:image/png;base64,'+source
          await image.decode()
          const out=document.createElement('canvas')
          out.width=w
          out.height=h
          const ctx=out.getContext('2d')!
          ctx.drawImage(image,-x,-y)
          return ctx.getImageData(0,0,w,h).data
        }))
        let changed=0,sum=0,max=0
        for(let i=0;i<pixels[0].length;i+=4){
          let delta=0
          for(let j=i;j<i+3;j++){
            const difference=Math.abs(pixels[0][j]-pixels[1][j])
            sum+=difference
            delta=Math.max(delta,difference)
          }
          max=Math.max(max,delta)
          if(delta>0) changed++
        }
        return {gpu,x,y,w,h,changed,max,meanAbsolute:sum/(w*h*3)}
      },{images:[before.toString('base64'),current.toString('base64')],width})
      expect(result.gpu).toContain('Intel(R) UHD')
      console.log(width,body,result.changed,result.max,result.meanAbsolute)
      rows.push({width,body,...result})
      await page.close()
    }
    writeFileSync('docs/optimization/fidelity.json',JSON.stringify(rows,null,2)+'\n')
    for(const row of rows) expect((row as {meanAbsolute:number}).meanAbsolute).toBeLessThan(1)
  }finally{await browser.close()}
})
