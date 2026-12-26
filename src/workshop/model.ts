export const types=['Rocky','Ocean','Desert','Ice','Volcanic','Gas giant'] as const
export type Kind=typeof types[number]

function design(seed:number,color:string,detail:number,water:number,air:number,clouds:number,rings:number){
  return {seed,color,detail,water,air,clouds,rings}
}
const defaults={
  Rocky:design(4381,'#c88162',68,0,14,4,0),
  Ocean:design(7246,'#89ad88',40,56,72,42,0),
  Desert:design(1735,'#e5a453',24,0,38,16,0),
  Ice:design(6502,'#b3e1f4',82,33,50,22,23),
  Volcanic:design(9123,'#69434a',72,0,42,10,0),
  'Gas giant':design(3027,'#edb680',52,0,58,35,72),
}
export function preset(type:Kind){
  return {version:1,type,...defaults[type],light:32,speed:24}
}
export type Planet=ReturnType<typeof preset>
export type Entry={name:string,planet:Planet}
export const key='aether.planets.v1'

// Keep offsets small so fine noise retains precision on the GPU.
export function offset(seed:number){
  return Array.from({length:3},()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed/4294967296*32
  })
}
function validate(value:unknown):Planet{
  const p=value as Planet
  if(!p||!types.includes(p.type)||p.version!==1||typeof p.color!=='string'||!/^#[a-fA-F0-9]{6}$/.test(p.color)
    ||Object.keys(p).length!==Object.keys(preset(p.type)).length
    ||!Number.isInteger(p.seed)||p.seed<0||p.seed>999999
    ||[p.light,p.speed,p.detail,p.water,p.air,p.clouds,p.rings].some(n=>!Number.isInteger(n)||n<0||n>100)
    ||(p.type==='Gas giant'&&p.water!==0))throw Error('Invalid planet')
  return p
}
export function parse(text:string){return validate(JSON.parse(text))}
export function readLibrary(text:string):Entry[]{
  const list:unknown=JSON.parse(text)
  if(!Array.isArray(list))throw Error('Invalid library')
  return list.map(item=>{
    if(typeof item?.name!=='string'||!item.name.trim()||item.name.length>40)throw Error('Invalid name')
    return {name:item.name,planet:validate(item.planet)}
  })
}
