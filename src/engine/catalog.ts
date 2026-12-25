export const scenes = {
  Earth: { maps:['/maps/2k_earth_daymap.jpg','/maps/2k_earth_clouds.jpg','/maps/2k_earth_nightmap.jpg'],
    rings:false, tilt:-.22, tint:'#65b8ff', spin:.041, type:'Terrestrial', index:'03' },
  Mars: { maps:['/maps/2k_mars.jpg'], rings:false, tilt:-.17,
    tint:'#ff9261', spin:.037, type:'Terrestrial', index:'04' },
  Saturn: { maps:['/maps/2k_saturn.jpg'], rings:true, tilt:.36,
    tint:'#ffdbaa', spin:.062, type:'Gas giant', index:'06' },
}
export type Body = keyof typeof scenes
export const bodies = Object.keys(scenes) as Body[]
export const settings = {
  Low:{segments:48, stars:1800, dpr:.8},
  Medium:{segments:80, stars:4200, dpr:1.15},
  High:{segments:128, stars:8200, dpr:2},
}
export type Tier = keyof typeof settings
export type Quality = Tier | 'Adaptive'
export const qualities: Quality[] = ['Low','Medium','High','Adaptive']

export function frameStats(times:number[]) {
  const sorted = [...times].sort((a,b)=>a-b)
  return {fps:Math.round(1000*times.length/times.reduce((sum,x)=>sum+x,0)),
    p95: Math.round(sorted[Math.ceil(times.length*.95)-1]*100)/100}
}

export function adapt(level:Tier, p95:number, budget:number):Tier {
  if(p95 > budget) return level==='High'?'Medium':'Low'
  if(p95 < budget*.7) return level==='Low'?'Medium':'High'
  return level
}
