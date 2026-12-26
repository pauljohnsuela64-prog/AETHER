import {useMemo} from 'react'
import {AdditiveBlending,Color,DoubleSide} from 'three'
import {useMaps} from '../engine/assets'
import type {Body} from '../engine/catalog'
import type {PlanetData} from './system'

function Surface({name}:{name:Body}){
  const [map]=useMaps(name,true)
  return map?<meshLambertMaterial map={map}/>:<meshBasicMaterial color="#658099"/>
}

const vertex=`
varying vec2 coord;
varying vec3 facing;
void main(){
  coord=uv;
  facing=normalMatrix*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`

// Painted cloud belts and rock grain in rotating surface coordinates.
const fragment=`
varying vec2 coord;
varying vec3 facing;
uniform vec3 tint;
uniform int kind;
#ifdef CLOSEUP
float hash(vec2 p){
  vec3 p3=fract(p.xyx*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
    mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float crater(vec2 p){
  vec2 cell=floor(p);
  float r=.09+.31*hash(cell);
  float d=length(fract(p)-.5)/r;
  return .26*exp(-pow(abs(d-.87)*7.,2.))-.31*(1.-smoothstep(.4,.91,d));
}
#endif
void main(){
  float x=coord.x*6.283185;
  float y=coord.y+.005*sin(x*5.+coord.y*38.)+.003*cos(x*11.);
  float stripes=sin(y*79.)*.16+sin(y*177.)*.08+cos(y*37.)*.14;
  float grain=sin(x*19.+sin(y*120.))*cos(y*63.+cos(x*12.));
  vec3 base=tint;
  if(kind==0) base*=.76+grain*.19+.13*sin(x*8.+sin(y*31.));
  if(kind==1) base*=.95+stripes*.6+grain*.06;
  if(kind==4){
    base=mix(vec3(.42,.16,.075),vec3(1.,.87,.64),smoothstep(-.24,.23,stripes));
    float spot=length((coord-vec2(.74,.43))*vec2(14.,27.));
    base=mix(base,vec3(.76,.20,.06),1.-smoothstep(.55,1.,spot));
  }
  if(kind>=6) base*=1.+stripes*(kind==6?.18:.5)+grain*.02;
  vec3 n=normalize(facing);
  #ifdef CLOSEUP
  vec2 p=coord*vec2(2.,1.);
  float cloud=noise2(p*8.)+.5*noise2(p*19.)+.27*noise2(p*48.)+.14*noise2(p*110.);
  float fine=noise2(p*420.)-.5;
  if(kind==0){
    float d=length(vec2(mod(p.x-.9,2.)-1.,p.y-.672)*vec2(.86,1.));
    float pits=crater(p*14.)+crater(p*37.)*.75+crater(p*94.)*.4;
    base=tint*(.52+cloud*.27+fine*.18+pits*(1.-smoothstep(.74,.9,p.y)));
    base+=tint*.28*exp(-abs(d-.10)*230.);
  }else{
    float v=y+.019*(cloud-.9);
    float wisps=noise2(vec2(x*4.,v*180.))+.55*noise2(vec2(x*12.,v*540.));
    if(kind==1)base=mix(vec3(.39,.14,.038),vec3(1.,.87,.54),smoothstep(.25,1.65,cloud+.3*sin(v*61.)+.18*wisps));
    if(kind==4||kind==7){
      float d=length((coord-vec2(.74,.378))*vec2(18.,29.))+.09*(cloud-.9);
      float belts=.5+.28*sin(v*69.)+.16*sin(v*126.)+.22*(wisps-.7);
      base=kind==4?mix(vec3(.32,.116,.048),vec3(1.,.88,.69),belts):tint*(.55+.55*belts);
      vec3 storm=kind==4?vec3(.72,.18,.06):vec3(.012,.036,.22);
      base=mix(base,storm*(.86+.13*sin(d*32.)),1.-smoothstep(.62,1.07,d));
      base+=vec3(.23)*exp(-abs(d-1.)*14.);
      if(kind==7)base+=.55*exp(-abs(v-.295)*170.)*smoothstep(.76,1.1,cloud);
    }
    if(kind==6)base=mix(base,vec3(.74,.97,.96),smoothstep(.66,.94,v)*.72);
    base*=.91+.12*wisps+.045*fine;
  }
  #endif
  float lit=max(0.,dot(n,normalize(vec3(-.55,.5,.6))));
  gl_FragColor=vec4(base*(.12+lit)+tint*.18*pow(1.-max(0.,n.z),3.),1.);
  #include <colorspace_fragment>
}`

export function World({planet,index,segments,detail=false}:{planet:PlanetData,index:number,segments:number,detail?:boolean}){
  const {name,color}=planet
  const uniforms=useMemo(()=>({tint:{value:new Color(color)},kind:{value:index}}),[color,index])
  return <>
    <mesh>
      <sphereGeometry args={[1,segments,segments/2]}/>
      {name==='Earth'||name==='Mars'||name==='Saturn'?<Surface name={name}/>:
        <shaderMaterial defines={detail?{CLOSEUP:1}:{}} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms}/>}
    </mesh>
  </>
}

export function Rings({aligned=false}:{aligned?:boolean}={}){
  return <group rotation-z={aligned?0:.23}><group rotation-x={Math.PI/2}>
    {[[1.18,1.4,.38],[1.42,1.87,.9],[1.94,2.16,.65],[2.18,2.22,.4]].map(([a,b,opacity])=>
      <mesh key={a}><ringGeometry args={[a,b,144]}/>
        <meshBasicMaterial color="#e6cda2" transparent opacity={opacity} side={DoubleSide} depthWrite={false}/>
      </mesh>)}
  </group></group>
}

export function Sun(){
  return <>
    <mesh>
      <sphereGeometry args={[.94,64,32]}/>
      <shaderMaterial vertexShader={vertex} fragmentShader={`
        varying vec3 facing;
        void main(){
          vec3 n=normalize(facing);
          float cells=sin(n.x*65.+cos(n.y*47.))*sin(n.y*75.+sin(n.x*33.));
          gl_FragColor=vec4(mix(vec3(1.,.31,.035),vec3(1.,.97,.67),n.z+cells*.12),1.);
        }`}/>
    </mesh>
    <mesh>
      <sphereGeometry args={[3.15,48,24]}/>
      <shaderMaterial vertexShader={vertex} transparent depthWrite={false} blending={AdditiveBlending}
        fragmentShader={`
          varying vec3 facing;
          void main(){
            float r=length(normalize(facing).xy);
            gl_FragColor=vec4(1.,.48,.13,1.45*pow(max(0.,1.-r),3.));
          }`}/>
    </mesh>
  </>
}
