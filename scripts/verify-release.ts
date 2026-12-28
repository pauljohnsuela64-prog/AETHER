// Node 24. Local mode uses an existing production-shaped build, never a remote host.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {chromium,request} from '@playwright/test'
import {get as httpGet} from 'node:http'
import {get as httpsGet} from 'node:https'
import {productionSite} from '../release.config.ts'
import {preview} from 'vite'

const target=process.argv[2]
const local=target==='--local'
assert(local || /^https:\/\/[a-z0-9.-]+$/.test(target??''),'Supply --local or an approved HTTPS origin without a trailing slash')
const expected=productionSite
assert(local || target===expected,'Use the approved production origin')
const config=JSON.parse(await readFile('vercel.json','utf8'))
const headers:Record<string,string>={}
for(const {key,value} of config.headers[0].headers)headers[key]=value
const baseURL=local?'http://127.0.0.1:4197':target
const server=local?await preview({preview:{host:'127.0.0.1',port:4197,strictPort:true,headers}}):null
const api=await request.newContext({baseURL,maxRedirects:0})

async function get(path:string,encoding='identity'){
  const response=await api.get(path,{headers:{'Accept-Encoding':encoding}})
  assert.equal(response.status(),200,path)
  return response
}

// Measure the same resources with gzip-only requests and retain Chrome's transfer overhead.
async function gzipSize(url:string){
  assert.equal(new URL(url).origin,baseURL)
  return new Promise<number>((resolve,reject)=>{
    const request=(local?httpGet:httpsGet)(url,{headers:{'Accept-Encoding':'gzip'}},response=>{
      if(response.statusCode!==200 || (url.endsWith('.js') && response.headers['content-encoding']!=='gzip')){
        response.resume()
        reject(Error('Unexpected gzip response for '+url))
        return
      }
      let bytes=0
      response.on('data',chunk=>{bytes+=chunk.length})
      response.on('end',()=>resolve(bytes))
      response.on('error',reject)
    })
    request.setTimeout(15000,()=>request.destroy(Error('No response for '+url)))
    request.on('error',reject)
  })
}

try{
  const home=await get('/')
  for(const [key,value] of Object.entries(headers))assert.equal(home.headers()[key.toLowerCase()],value,key)
  if(!local){
    assert.doesNotMatch(home.headers()['cache-control']??'',/immutable/)
    for(const path of ['/missing-release-check','/assets/missing-release-check.js'])
      assert.equal((await api.get(path)).status(),404,path)
  }
  assert.equal(await (await get('/robots.txt')).text(),'User-agent: *\nAllow: /\nSitemap: '+expected+'/sitemap.xml\n')
  const xml=await (await get('/sitemap.xml')).text()
  const links=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1])
  assert.equal(links.length,23)
  assert.equal(new Set(links).size,23)
  for(const url of links){
    assert.equal(new URL(url).origin,expected)
    const path=new URL(url).pathname
    assert.equal(url,expected+path)
    const response=await get(path)
    assert.doesNotMatch(response.headers()['x-robots-tag']??'',/noindex|nofollow|none/i,url)
    const html=await response.text()
    assert(html.includes('property="og:url" content="'+url+'"'),url)
    assert(html.includes('rel="canonical" href="'+url+'"'),url)
    assert(html.includes('property="og:image" content="'+expected+'/social.jpg"'),url)
    assert(html.includes('<meta name="robots" content="index, follow"'),url)
    assert.doesNotMatch(html,/noindex|nofollow/i,url)
  }
  for(const path of ['/engine','/design-system','/experiments/a','/experiments/b','/experiments/c'])
    assert.match(await (await get(path)).text(),/noindex/)
  assert.match((await get('/social.jpg')).headers()['content-type'],/^image\/jpeg/)
  for(const font of ['manrope','ibm-plex-mono','cormorant-garamond'])
    assert.match(await (await get('/fonts/'+font+'/LICENSE.txt')).text(),/OPEN FONT LICENSE/i)
  assert.match(await (await get('/CREDITS.txt')).text(),/Solar System Scope/)
  assert.match(await (await get('/FIBER-LICENSE.txt')).text(),/Poimandres/)
  assert.match(await (await get('/THIRD-PARTY-LICENSES.md')).text(),/Permission is hereby granted/)
  const entry=(await home.text()).match(/src="(\/assets\/[^"]+\.js)"/)?.[1]
  assert(entry)
  const identity=await get(entry)
  if(!local)assert.match(identity.headers()['cache-control'],/immutable/)
  for(const encoding of ['br','gzip']){
    const response=await get(entry,encoding)
    assert.equal(response.headers()['content-encoding'],encoding)
    assert((await response.body()).equals(await identity.body()),encoding+' decoded bytes')
    console.log(encoding,'matches identity',response.headers()['vary'])
  }
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL})
  try{
    for(const width of [390,1440]){
      const page=await browser.newPage({viewport:{width,height:900}})

      const errors:string[]=[]
      let entryEncoding=''
      page.on('response',res=>{if(res.url()===baseURL+entry)entryEncoding=res.headers()['content-encoding']})
      page.on('pageerror',error=>errors.push(error.message))
      page.on('console',message=>{if(message.type()==='error')errors.push(message.text())})
      await page.goto(baseURL,{waitUntil:'networkidle'})
      await page.locator('h1').first().waitFor()
      const sizes=await page.evaluate(()=>{
        const resources=performance.getEntries().filter(e=>['resource','navigation'].includes(e.entryType)) as PerformanceResourceTiming[]
        return {urls:resources.map(e=>e.name),overhead:resources.reduce((n,e)=>n+e.transferSize-e.encodedBodySize,0),transfer:resources.reduce((n,e)=>n+e.transferSize,0),
          js:resources.filter(e=>e.name.endsWith('.js')).reduce((n,e)=>n+e.encodedBodySize,0)}
      })
      console.log(width,entryEncoding,sizes.transfer,sizes.js)
      assert(sizes.transfer>0 && sizes.transfer<=150*1024)
      assert(sizes.js>0 && sizes.js<=100*1024)
      assert.deepEqual(errors,[])
      if(width===1440){
        let calculated=sizes.overhead
        let js=0
        for(const url of sizes.urls){
          const bytes=await gzipSize(url)
          calculated+=bytes
          if(url.endsWith('.js'))js+=bytes
        }
        console.log('gzip calculated transfer',calculated,'encoded JS',js)
        assert(js>0 && js<=100*1024 && calculated<=150*1024)
        for(const path of ['/explore/earth','/discover/orion','/create','/simulate','/capture','/observatory']){
          await page.goto(baseURL+path,{waitUntil:'networkidle'})
          await page.getByRole('main').waitFor()
          assert(!/Page not found/.test(await page.title()),path)
          assert.deepEqual(errors,[],path+' browser errors: '+errors.join(', '))
        }
      }
      await page.close()
    }
  }finally{await browser.close()}
  console.log(local?'Local release checks passed. Hosted routing, cache and 404 status unverified.':'Hosted release checks passed.')
}finally{
  await api.dispose()
  await server?.close()
}
