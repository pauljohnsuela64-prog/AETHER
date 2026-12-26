// Original object-space value noise. No texture upload or seams at the poles.
export const vertex=`
varying vec3 point,pos;
void main(){
  point=position;
  pos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
export const fragment=`
varying vec3 point,pos;
uniform vec3 origin,tint,sun;
uniform float detail,water,air,clouds,rings;
uniform int kind;
uniform bool ring;
float hash(vec3 p){
  p=fract(p*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float noise(vec3 p){
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec3 x=vec3(1,0,0),y=x.zxy,z=x.yzx;
  return mix(mix(mix(hash(i),hash(i+x),f.x),mix(hash(i+y),hash(i+x+y),f.x),f.y),
             mix(mix(hash(i+z),hash(i+x+z),f.x),mix(hash(i+y+z),hash(i+x+y+z),f.x),f.y),f.z);
}
float terrain(vec3 p){
  float h=0.,a=.51;
  for(int i=0;i<6;i++){
    h+=a*noise(p);
    p=p.yzx*2.09+3.12;
    a*=.5;
  }
  return h;
}
void main(){

  if(ring){
    float r=length(point);
    float bands=noise(vec3(r*82.,origin.xy))*.65+.35*noise(vec3(r*310.,origin.yz));
    float shade=dot(pos,sun)<0. ? smoothstep(.94,1.03,length(cross(pos,sun))) : 1.;
    gl_FragColor=vec4(mix(tint,vec3(.98,.88,.74),.55)*(.09+.8*shade)*bands,
      rings*(.3+bands)*smoothstep(.012,.032,abs(r-1.56))*smoothstep(1.18,1.24,r)*(1.-smoothstep(1.72,1.8,r)));
  }else{
    vec3 n=normalize(pos),v=normalize(cameraPosition-pos),p=normalize(point);
    vec3 q=p*(2.+detail*4.)+origin;
    float h=terrain(q);
    float c=terrain(p*4.7+origin.zxy+2.4*h);
    float mask=smoothstep(.64,.78,c+clouds*.62-.1)*min(1.,clouds*6.);
    float ocean=1.-smoothstep(water-.01,water+.01,h);
    vec3 rock=tint*(.18+1.25*smoothstep(.25,.78,h));
    vec3 glow=vec3(0.);
    if(kind==5){
      float lat=p.y* (9.+detail*32.)+h*2.5+c*.65;
      float stripe=noise(vec3(lat,origin.xy))*.65+.35*noise(vec3(lat*4.,origin.yz));
      rock=mix(vec3(.08,.045,.06),tint*1.3,smoothstep(.18,.64,stripe));
      rock=mix(rock,vec3(.96,.86,.76),smoothstep(.54,.82,stripe+c*.13));
      mask=clouds*smoothstep(.36,.7,c);
      ocean=0.;
    }else{
      if(kind==2)rock*=.8+.22*sin(h*90.+p.y*22.);
      if(kind==3)rock=mix(tint*.22,tint*1.3,smoothstep(.22,.55,h));
      if(kind==4){
        float lava=1.-smoothstep(.002,.026,abs(h-.47));
        glow=vec3(1.,.12,.008)*lava*(.45+c);
      }
      rock=mix(rock,mix(vec3(.004,.026,.11),vec3(.012,.35,.48),smoothstep(water-.18,water,h)),ocean);
    }
    float light=dot(n,sun);
    float ridge=clamp((dFdx(h)-dFdy(h))*15.,-.34,.36);
    if(kind!=5)rock*=1.+ridge*(1.-ocean);
    float spec=pow(max(0.,dot(reflect(-sun,n),v)),48.)*ocean;
    vec3 albedo=mix(rock+spec,vec3(.96,.98,1.),mask*.94);
    vec3 sky=kind==4?vec3(1.,.22,.05):kind==2?vec3(1.,.62,.24):vec3(.25,.62,1.);
    float rim=pow(1.-max(0.,dot(n,v)),3.);
    vec3 rgb=albedo*(.038+1.24*max(0.,light)) + glow*(1.-mask)+sky*air*(rim*1.65+.035)*smoothstep(-.48,.36,light);
    gl_FragColor=vec4(rgb,1.);
  }
  #include <colorspace_fragment>
}`
