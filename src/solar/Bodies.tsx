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
  float lit=max(0.,dot(n,normalize(vec3(-.55,.5,.6))));
  gl_FragColor=vec4(base*(.12+lit)+tint*.18*pow(1.-max(0.,n.z),3.),1.);
  #include <colorspace_fragment>
}`

export function World({planet,index,segments}:{planet:PlanetData,index:number,segments:number}){
  const {name,color}=planet
  const uniforms=useMemo(()=>({tint:{value:new Color(color)},kind:{value:index}}),[color,index])
  return <>
    <mesh>
      <sphereGeometry args={[1,segments,segments/2]}/>
      {name==='Earth'||name==='Mars'||name==='Saturn'?<Surface name={name}/>:
        <shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms}/>}
    </mesh>
  </>
}

export function Rings(){
  return <group rotation-z={.23}><group rotation-x={Math.PI/2}>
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
