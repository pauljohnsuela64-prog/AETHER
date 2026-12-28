import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {dirname,resolve} from 'node:path'
import type {Plugin} from 'vite'
import {planets,planetPath} from './src/solar/system.ts'
import {catalog} from './src/discover/catalog.ts'

export const productionSite='https://aether-three-flame.vercel.app'

export function productionOrigin(env:NodeJS.ProcessEnv){
  if(env.VERCEL_ENV && env.VERCEL_ENV!=='production')return ''
  const host=env.VERCEL_PROJECT_PRODUCTION_URL
  const origin=env.SITE_ORIGIN || (env.VERCEL_ENV==='production' && host ? 'https://'+host : '')
  if(!origin && env.VERCEL_ENV!=='production')return ''
  if(origin!==productionSite)throw Error('Expected production origin '+productionSite)
  return origin
}

const publicPages:Record<string,[string,string]>={
  '/':['A universe within reach','Explore planets and deep space, build worlds, simulate gravity and photograph the cosmos in AETHER, an interactive astronomy lab.'],
  '/explore':['Explore','Tour the eight planets, compare their orbits and visit illustrated surface features.'],
  '/discover':['Discover','Travel through galaxies, nebulae, black holes and star clusters in eight deep-space scenes.'],
  '/create':['Create','Build a planet from terrain to atmosphere and save your worlds in this browser.'],
  '/simulate':['Simulate','Experiment with orbits, collisions and flybys in a hands-on gravity laboratory.'],
  '/capture':['Capture','Frame cosmic photographs, export PNGs and keep a local gallery.'],
  '/observatory':['Observatory','Compare celestial objects, explore cosmic scale and follow the history of the universe.'],
}
planets.forEach(({name},i)=>{publicPages[planetPath(i)]=[name+' · Explore','Visit '+name+' and explore its physical properties and illustrated features.']})
for(const {name,slug,kind} of catalog)publicPages['/discover/'+slug]=[name+' · Discover',name+' · '+kind+'. Explore an illustrated view and scientific profile.']

export function renderPages(shell:string,origin:string){
  const files:Record<string,string>={}
  const hidden=['/engine','/design-system','/experiments/a','/experiments/b','/experiments/c','/404']
  for(const path of [...Object.keys(publicPages),...hidden]){
    const [name,description]=publicPages[path]??[path==='/404'?'Page not found':'AETHER tools','Interactive astronomy laboratory']
    const title=name+' · AETHER'
    const tags=origin && publicPages[path] ? [
      '<meta name="robots" content="index, follow" />',
      '<link rel="canonical" href="'+origin+path+'" />',
      '<meta property="og:type" content="website" />',
      '<meta property="og:url" content="'+origin+path+'" />',
      '<meta property="og:title" content="'+title+'" />',
      '<meta property="og:description" content="'+description+'" />',
      '<meta property="og:image" content="'+origin+'/social.jpg" />',
      '<meta property="og:image:alt" content="AETHER homepage with the rings of Saturn" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    ].join('\n    ') : '<meta name="robots" content="noindex" />'
    files[(path==='/'?'index':path.slice(1))+'.html']=shell
      .replace(/<title>.*?<\/title>/,'<title>'+title+'</title>\n    '+tags)
      .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+description+'" />')
  }
  files['robots.txt']=origin ? 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n'
  if(origin)files['sitemap.xml']='<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    Object.keys(publicPages).map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n'
  return files
}

// Generate static entry points from the final hashed Vite shell. No client router or server required.
export const releasePages:Plugin={
  name:'release-pages',
  apply:'build',
  async writeBundle({dir}){
    if(!dir)return
    const shell=await readFile(resolve(dir,'index.html'),'utf8')
    const files=renderPages(shell,productionOrigin(process.env))
    await Promise.all(Object.entries(files).map(async ([file,contents])=>{
      const destination=resolve(dir,file)
      await mkdir(dirname(destination),{recursive:true})
      await writeFile(destination,contents)
    }))
  },
}
