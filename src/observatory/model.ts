import {planetPath,planets,type PlanetData} from '../solar/system'
import {profiles} from '../solar/profiles'
import {catalog} from '../discover/catalog'

export const references={
  sizes:'https://www.jpl.nasa.gov/_edu/pdfs/scaless_reference.pdf',
  periods:'https://nssdc.gsfc.nasa.gov/planetary/factsheet/',
  units:'https://ssd.jpl.nasa.gov/astro_par.html',
  glossary:'https://science.nasa.gov/mission/hubble/multimedia/hubble-glossary/',
  origins:'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-big-bang/',
  webb:'https://science.nasa.gov/mission/webb/early-universe/',
  solar:'https://science.nasa.gov/solar-system/solar-system-facts/',
}

export type Entry={
  name:string,id:string,category:string,kind:string,code:string,text:string,source:string,path:string,
  planet?:PlanetData,ly?:number
}

// Discover labels are rounded light-years. Never use the renderer's compressed coordinates.
export const objects:Entry[]=[
  ...catalog.map(d=>({
    name:d.name,id:d.slug,category:d.category,kind:d.kind,code:d.code,text:d.fact,
    source:d.slug==='sagittarius-a'?'https://www.jpl.nasa.gov/edu/resources/gallery/black-holes-by-the-numbers/':d.source,
    path:'/discover/'+d.slug,
    ly:Number(d.distance.replaceAll(',','').replace(' million',''))*(d.distance.endsWith(' million')?1e6:1)
  })),
  ...planets.map((planet,i)=>({
    name:planet.name,id:planet.name.toLowerCase(),category:'Planets',kind:planet.kind,
    code:'Planet '+(i+1),text:profiles[planet.name].summary,planet,path:planetPath(i),
    source:'https://science.nasa.gov/'+planet.name.toLowerCase()+'/facts/'
  }))
]
export const categories=['All','Planets',...new Set(catalog.map(d=>d.category))]
function normalize(text:string){
  return text.toLowerCase().replace(/messier\s*(?=\d)/g,'m').replace(/[\s*-]/g,'')
}
export function matches(text:string,query:string){
  return normalize(text).includes(normalize(query))
}
export function match(query:string,category:string){
  return objects.filter(o=>{
    if(category!=='All'&&o.category!==category)return false
    const profile=o.planet?profiles[o.name]:undefined
    return [o.name,o.kind,o.category,o.code,o.text,...(profile?.sites.map(s=>s.name)??[]),
      ...(profile?.moons.map(m=>m[0])??[])].some(field=>matches(field,query))
  })
}
export type Unit='km'|'AU'|'ly'
const inKm={km:1,AU:149597870.7,ly:9460730472580.8}
export function convert(value:number,from:Unit,to:Unit){
  return from===to?value:value*inKm[from]/inKm[to]
}
export function amount(n:number){
  return n!==0&&(n<.001||n>=1e9)?n.toExponential(3):n.toLocaleString('en-US',{maximumSignificantDigits:6})
}
export function comparison(a:Entry,b:Entry,unit:Unit){
  const rows:string[][]=[]
  function add(label:string,value:(o:Entry)=>string|undefined){
    const first=value(a),second=value(b)
    if(first||second)rows.push([label,first??'—',second??'—'])
  }
  add('Class',o=>o.kind)
  add('Catalog ID',o=>o.planet?undefined:o.code)
  add('Equatorial diameter',o=>o.planet&&amount(o.planet.diameter)+' km')
  add('Mean distance from Sun',o=>o.planet&&amount(convert(o.planet.au,'AU',unit))+' '+unit)
  add('Orbit around Sun',o=>o.planet&&amount(o.planet.days)+' days')
  add('Distance from Earth',o=>o.ly?amount(convert(o.ly,'ly',unit))+' '+unit:undefined)
  return rows
}
export const logPosition=(km:number)=>(Math.log10(km)-3)/18
export const landmarks=objects.flatMap(o=>o.planet?[
  {object:o,lane:0,label:o.name+' · diameter',km:o.planet.diameter},
  {object:o,lane:1,label:o.name+' · from Sun',km:convert(o.planet.au,'AU','km')},
]:[{object:o,lane:2,label:o.name+' · from Earth',km:convert(o.ly!,'ly','km')}]).sort((a,b)=>a.km-b.km)

export function readSaved(raw:string):Record<string,string>{
  const data=JSON.parse(raw)
  if(!data||typeof data!=='object'||Array.isArray(data)||Object.entries(data).some(([id,note])=>
    !objects.some(o=>o.id===id)||typeof note!=='string'||note.length>300))throw Error('Invalid observations')
  return data
}

const {origins,webb,solar,glossary,units}=references
export const events=[
  {years:0,when:'First instant',name:'Big Bang',text:'The early universe was hot and dense. As space expanded, the matter and radiation within it cooled.',source:origins},
  {years:3/525960,when:'First few minutes',name:'Light nuclei form',text:'Protons and neutrons combined into light nuclei, including helium. It was still too hot for stable neutral atoms.',source:origins},
  {years:380000,when:'380,000 years',name:'First neutral atoms',text:'Electrons settled into atoms. Light could finally travel great distances without scattering. We detect that light today as the cosmic microwave background.',source:webb},
  {years:2e8,when:'First few hundred million years',name:'First stars',text:'Gravity drew gas into dense clouds. The first stars lit up as fusion began in their cores. The date of first light is uncertain.',source:webb},
  {years:4.6e8,when:'460 million years',name:'Early star clusters',text:'A foreground galaxy cluster magnified the light of a young galaxy. Webb resolved five star clusters there, already in place by this time.',source:webb},
  {years:1e9,when:'1 billion years',name:'Reionization',text:'Over hundreds of millions of years, ultraviolet light stripped electrons from much of the hydrogen between galaxies. By this age the process was largely complete.',source:webb},
  {years:9.2e9,when:'9.2 billion years',name:'Solar system forms',text:'About 4.6 billion years ago, a cloud collapsed into a spinning disk. The Sun grew at the center and planets assembled from material around it.',source:solar},
  {years:13.8e9,when:'13.8 billion years',name:'Today',text:'The universe is still expanding. Looking farther into space lets us see earlier chapters because light takes time to reach us.',source:webb},
]
function term(name:string,text:string,source=glossary){return {name,text,source}}
export const terms=[
  term('Astronomical unit (AU)','A length of exactly 149,597,870.7 km, close to Earth’s average distance from the Sun.',units),
  term('Big Bang','The model describing the expansion and cooling of an initially hot, dense universe.',origins),
  term('Black hole','A region whose gravity prevents even light from escaping once it crosses the event horizon.'),
  term('Cosmic microwave background (CMB)','Faint radiation left over from when the universe first became transparent to light.',webb),
  term('Diameter','The distance across a body through its center. Equatorial diameter is measured in the plane of its equator.',references.sizes),
  term('Event horizon','The boundary around a black hole beyond which no signal can reach an outside observer.'),
  term('Galaxy','A collection of stars, gas, dust and dark matter held together by gravity.'),
  term('Gravity','The attraction between masses that shapes orbits and holds galaxies together.'),
  term('Light-year (ly)','The distance light travels in vacuum in one Julian year of 365.25 days, about 9.46 trillion km.',units),
  term('Nebula','A cloud of gas and dust in space. Some nebulae host newborn stars, while others contain material shed by dying stars.'),
  term('Orbit','The path of one body around another under the influence of gravity.'),
  term('Orbital period','The time required to complete one orbit. Planetary periods here use Earth days.',references.periods),
  term('Planet','In our solar system, a nearly round body that orbits the Sun and has cleared its orbital neighborhood.','https://science.nasa.gov/solar-system/planets/what-is-a-planet/'),
  term('Redshift','A shift toward longer wavelengths. Expansion of space stretches the light of distant galaxies.',webb),
  term('Reionization','The era when radiation from early objects stripped electrons from neutral gas between galaxies.',webb),
  term('Star','A luminous body of hot gas. During most of its life, nuclear fusion supplies its energy.'),
  term('Star cluster','A group of stars that formed together and are bound or loosely associated by gravity.'),
]
