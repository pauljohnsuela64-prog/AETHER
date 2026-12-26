// NASA/JPL physical values are separate from the illustrated geometry and starting angles.
export const planets=[
  {name:'Mercury',kind:'Terrestrial',diameter:4879,au:.39,days:88,track:1.8,radius:.16,phase:3.9,color:'#c5b6a7'},
  {name:'Venus',kind:'Terrestrial',diameter:12104,au:.72,days:224.7,track:2.75,radius:.23,phase:2.6,color:'#ffca78'},
  {name:'Earth',kind:'Terrestrial',diameter:12756,au:1,days:365.2,track:3.75,radius:.28,phase:5.8,color:'#60b5f3'},
  {name:'Mars',kind:'Terrestrial',diameter:6792,au:1.52,days:687,track:4.75,radius:.21,phase:1.1,color:'#f3784e'},
  {name:'Jupiter',kind:'Gas giant',diameter:142984,au:5.2,days:4331,track:6.15,radius:.62,phase:3.52,color:'#efbd96'},
  {name:'Saturn',kind:'Gas giant',diameter:120536,au:9.54,days:10747,track:7.8,radius:.52,phase:.34,color:'#efd091'},
  {name:'Uranus',kind:'Ice giant',diameter:51118,au:19.2,days:30589,track:9.35,radius:.37,phase:5.07,color:'#88e5e4'},
  {name:'Neptune',kind:'Ice giant',diameter:49528,au:30.06,days:59800,track:10.9,radius:.36,phase:2.78,color:'#638dff'},
]
export type PlanetData=typeof planets[number]
export function position(p:PlanetData,days:number){
  const angle=p.phase-2*Math.PI*days/p.days
  return [p.track*Math.cos(angle),p.track*Math.sin(angle)] as const
}
export type Action='left'|'right'|'up'|'down'|'near'|'far'|'focus'|'reset'|'wide'

export function planetPath(index:number){
  return '/explore/'+planets[index].name.toLowerCase()
}
export function planetIndex(slug:string|null){
  return planets.findIndex(p=>p.name.toLowerCase()===slug)
}
