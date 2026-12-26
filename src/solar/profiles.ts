export type Site={name:string,lat:number,lon:number,note:string}
type Profile={
  layer:'Surface'|'Atmosphere'
  summary:string
  sites:Site[]
  moons:[name:string,description:string,color:string][]
}

// Approximate east longitudes on the illustrated maps. Weather has no fixed longitude.
export const profiles:Record<string,Profile>={
  Mercury:{
    layer:'Surface',summary:'The smallest planet has a large metal core. Its thin exosphere offers little protection from incoming rocks.',
    sites:[
      {name:'Caloris Basin',lat:31,lon:162,note:'An ancient impact excavated this basin about 1,550 km across. The bright rim here marks its approximate extent.'},
      {name:'Northern plains',lat:67,lon:94,note:'Ancient lava flooded low ground in the north, burying older craters beneath smoother plains.'},
    ],moons:[],
  },
  Venus:{
    layer:'Atmosphere',summary:'A dense blanket of carbon dioxide traps heat above this rocky world. Clouds hide the ground in visible light.',
    sites:[
      {name:'Equatorial winds',lat:0,lon:5,note:'High clouds race around Venus in about four Earth days, far faster than the planet turns.'},
      {name:'Cloud streaks',lat:44,lon:57,note:'Dark markings stand out in ultraviolet light. The material absorbing that light is still under investigation.'},
    ],moons:[],
  },
  Earth:{
    layer:'Surface',summary:'Liquid oceans cover about 71% of our rocky planet. A nitrogen-rich atmosphere carries water between ocean and land.',
    sites:[
      {name:'Sahara Desert',lat:23,lon:13,note:'The pale band across northern Africa is dry land. Sand seas share this desert with broad stretches of exposed rock.'},
      {name:'Indian Ocean',lat:-16,lon:70,note:'Between Africa, Asia and Australia, the northern ocean experiences currents that reverse with the monsoon winds.'},
    ],moons:[['Moon','Craters surround dark plains formed by ancient lava flows.','#bbb8ae']],
  },
  Mars:{
    layer:'Surface',summary:'Iron minerals give the dust its rusty color. A thin carbon dioxide atmosphere still carries dust across the planet.',
    sites:[
      {name:'Olympus Mons',lat:18.6,lon:-133.8,note:'Successive lava flows built a vast shield volcano with long, gentle slopes and a summit wider than many cities.'},
      {name:'Valles Marineris',lat:-13,lon:-65,note:'This system of linked canyons runs roughly 3,870 km along the equatorial region.'},
    ],moons:[['Phobos','The larger moon is slowly spiraling inward.','#ac9078'],['Deimos','The outer moon has a smoother blanket of loose debris.','#c6b5a2']],
  },
  Jupiter:{
    layer:'Atmosphere',summary:'A gas giant with no solid surface. Hydrogen and helium dominate the atmosphere, where opposing winds separate bands of clouds.',
    sites:[
      {name:'Great Red Spot',lat:-22,lon:86.4,note:'This long-lived anticyclone swirls south of the equator. Its size and color change over time.'},
      {name:'Equatorial zone',lat:1,lon:42,note:'Bright zones alternate with darker belts. Fast jets run along the boundaries between them.'},
    ],moons:[['Io','Active volcanoes continually reshape its crust.','#e6b950'],['Europa','An ocean likely lies beneath fractured ice.','#d5bba0'],['Ganymede','The largest moon in the solar system has its own magnetic field.','#998571'],['Callisto','An ancient crust records countless impacts.','#887e76']],
  },
  Saturn:{
    layer:'Atmosphere',summary:'A gas giant with no solid surface. Countless pieces of ice form the bright rings that encircle its equator.',
    sites:[
      {name:'North polar hexagon',lat:78,lon:12,note:'A six-sided jet stream surrounds the pole. The marker locates the region on a simplified cloud map.'},
      {name:'Equatorial jet',lat:4,lon:64,note:'Winds near the equator can reach about 500 meters per second in the upper atmosphere.'},
    ],moons:[['Titan','A thick atmosphere hangs over lakes of liquid hydrocarbons.','#e9ac55'],['Enceladus','Water-rich plumes escape through cracks near the south pole.','#def3ff']],
  },
  Uranus:{
    layer:'Atmosphere',summary:'An ice giant with no solid surface. Methane absorbs red light. The rotation axis lies nearly in the orbital plane.',
    sites:[
      {name:'Equatorial flow',lat:-5,lon:20,note:'Winds around the equator flow against the direction of planetary rotation.'},
      {name:'High-latitude winds',lat:56,lon:70,note:'Closer to the poles, winds change direction and travel with the spin of the planet.'},
    ],moons:[['Miranda','Cliffs and ridged regions interrupt older cratered terrain.','#aba9a4'],['Titania','The largest Uranian moon has long fault valleys.','#aea092']],
  },
  Neptune:{
    layer:'Atmosphere',summary:'An ice giant with no solid surface. Despite weak sunlight, its winds can exceed 2,000 km/h.',
    sites:[
      {name:'Great Dark Spot',lat:-22,lon:86.4,note:'Voyager 2 saw this storm in 1989. It later vanished. The dark oval reconstructs its appearance.'},
      {name:'Methane clouds',lat:-37,lon:39,note:'Bright clouds high in the atmosphere can form as methane vapor cools and freezes.'},
    ],moons:[['Triton','Its orbit runs opposite to the spin of Neptune.','#d6bfb5']],
  },
}
