const hubble='https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/'
const messier=(n:number)=>hubble+'hubble-messier-catalog/messier-'+n+'/'

export const catalog=[
  {slug:'andromeda',name:'Andromeda',category:'Galaxies',kind:'Spiral galaxy',code:'M31',distance:'2.5 million',
    fact:'Our nearest large galactic neighbor spans so much of the sky that Hubble had to stitch together many exposures to map its disk.',
    guide:'Orbit from the tilted disk toward its pole to trace the spiral arms around the bright central bulge.',source:messier(31)},
  {slug:'whirlpool',name:'Whirlpool',category:'Galaxies',kind:'Spiral galaxy',code:'M51',distance:'31 million',
    fact:'A smaller companion tugs on this galaxy. Blue clusters of young stars and pink regions of glowing gas line its sweeping arms.',
    guide:'Follow the two arms outward from the nucleus. Look for the smaller companion just beyond the disk.',source:messier(51)},
  {slug:'orion',name:'Orion',category:'Nebulae',kind:'Emission nebula',code:'M42',distance:'1,500',
    fact:'New stars form inside this cloud in Orion’s sword. Ultraviolet light from hot young stars in the Trapezium makes the surrounding gas glow.',
    guide:'Focus on the bright central cavity, then orbit to separate the overlapping clouds of gas and dust.',source:messier(42)},
  {slug:'eagle',name:'Eagle',category:'Nebulae',kind:'Star-forming nebula',code:'M16',distance:'7,000',
    fact:'The Pillars of Creation occupy a small part of the Eagle Nebula. Light from nearby young stars slowly erodes these dense columns of gas and dust.',
    guide:'Look for darker columns outlined by light. Their silhouettes suggest the pillars, with color used to separate layers.',source:messier(16)},
  {slug:'sagittarius-a',name:'Sagittarius A*',category:'Black holes',kind:'Supermassive black hole',code:'Sgr A*',distance:'26,000',
    fact:'The black hole at the center of the Milky Way draws in hot gas from nearby stars. Chandra observations suggest only a tiny fraction reaches the event horizon.',
    guide:'Compare the thin, glowing accretion disk with the curved image of its far side. Disk brightness is exaggerated.',source:'https://science.nasa.gov/image-article/apod-2013-september-6-the-quiet-sagittarius-a/'},
  {slug:'m87',name:'M87*',category:'Black holes',kind:'Supermassive black hole',code:'M87*',distance:'55 million',
    fact:'At the center of the galaxy M87 lies a black hole with about 6.5 billion times the mass of the Sun. The Event Horizon Telescope revealed its shadow in 2019.',
    guide:'Orbit toward the disk plane. Toggle lensing to compare the glowing arcs with the direct view of the disk.',source:'https://science.nasa.gov/svs/m87-telescopes-unite-in-unprecedented-observations-of-famous-black-hole/'},
  {slug:'pleiades',name:'Pleiades',category:'Star clusters',kind:'Open cluster',code:'M45',distance:'445',
    fact:'Also called the Seven Sisters, this group contains far more stars than the eye can pick out. Dust scatters blue light from its brightest members.',
    guide:'Orbit the loose group of blue stars to see how stars at different depths appear to move past each other.',source:messier(45)},
  {slug:'omega-centauri',name:'Omega Centauri',category:'Star clusters',kind:'Globular cluster',code:'NGC 5139',distance:'17,000',
    fact:'Millions of stars crowd into this cluster in Centaurus. Its stars show a wider range of chemical compositions than those in many other globular clusters.',
    guide:'Focus on the dense core, then pull back to see how the stars thin out toward the halo.',source:hubble+'hubble-caldwell-catalog/caldwell-80/'},
] as const
export type Destination=typeof catalog[number]
export const bySlug=(slug:string)=>catalog.find(entry=>entry.slug===slug)
