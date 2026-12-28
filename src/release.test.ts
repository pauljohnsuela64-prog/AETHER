import {readFileSync} from 'node:fs'
import {expect,test} from 'vitest'
import {productionOrigin,renderPages} from '../release.config'

const host='aether-three-flame.vercel.app'
const site='https://'+host
const shell='<title>Home</title><meta name="description" content="AETHER" />'

test('only the approved production origin can enable discovery',()=>{
  expect(productionOrigin({VERCEL_ENV:'production',VERCEL_PROJECT_PRODUCTION_URL:host})).toBe(site)
  expect(productionOrigin({SITE_ORIGIN:site})).toBe(site)
  for(const value of ['https://example.org','http://'+host,site+'/',site+'?query','https://user:pass@'+host]){
    expect(()=>productionOrigin({SITE_ORIGIN:value})).toThrow()
  }
  expect(()=>productionOrigin({VERCEL_ENV:'production'})).toThrow()
})

test('all public entries match the production sitemap and exclude tools and errors',()=>{
  const files=renderPages(shell,site)
  const hidden=['engine','design-system','experiments/a','experiments/b','experiments/c','404']
  const urls=[]
  for(const [file,body] of Object.entries(files)){
    if(!file.endsWith('.html'))continue
    const route=file.slice(0,-5)
    if(hidden.includes(route)){
      expect(body).toContain('noindex')
      expect(body).not.toContain('canonical')
      continue
    }
    const url=site+'/'+(route==='index'?'':route)
    urls.push(url)
    expect(body).toContain('name="robots" content="index, follow"')
    expect(body).not.toMatch(/noindex|nofollow/)
    expect(body).toContain('rel="canonical" href="'+url+'"')
    expect(body).toContain('property="og:url" content="'+url+'"')
    expect(body).toContain(site+'/social.jpg')
  }
  for(const route of hidden)expect(files[route+'.html']).toContain('noindex')
  expect(urls).toHaveLength(23)
  expect(urls).toEqual(expect.arrayContaining([site+'/explore/earth',site+'/discover/orion']))
  expect([...files['sitemap.xml'].matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])).toEqual(urls)
  expect(files['robots.txt']).toBe('User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n')
})

test('preview and unconfigured builds keep every entry private from search',()=>{
  for(const env of [{},{VERCEL_ENV:'preview',SITE_ORIGIN:site,VERCEL_PROJECT_PRODUCTION_URL:host},{VERCEL_ENV:'development',SITE_ORIGIN:site}]){
    const files=renderPages(shell,productionOrigin(env))
    expect(files['sitemap.xml']).toBeUndefined()
    expect(files['robots.txt']).toBe('User-agent: *\nDisallow: /\n')
    for(const [path,body] of Object.entries(files)){
      if(!path.endsWith('.html'))continue
      expect(body).toContain('noindex')
      expect(body).not.toContain('canonical')
    }
  }
})

test('only the canonical host escapes the blanket noindex header',()=>{
  const config=JSON.parse(readFileSync('vercel.json','utf8'))
  const rules=config.headers.filter((rule:{headers:{key:string}[]})=>
    rule.headers.some(h=>h.key.toLowerCase()==='x-robots-tag'))
  expect(rules).toEqual([{source:'/(.*)',missing:[{type:'host',value:host}],
    headers:[{key:'X-Robots-Tag',value:'noindex, nofollow'}]}])
})
