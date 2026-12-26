// Each ray starts at the camera. Its closest point to the origin gives a
// stable screen coordinate in scene units even as the observer orbits.
export const vertex=`
varying vec3 ray;
void main(){
  vec3 local=vec3(position.xy/vec2(projectionMatrix[0][0],projectionMatrix[1][1]),-1.);
  ray=local*mat3(viewMatrix);
  gl_Position=vec4(position.xy,0.,1.);
}`

const common=`
varying vec3 ray;
uniform float elapsed;
uniform bool alternate;
uniform bool lens;
float hash(vec2 p){
  vec3 q=fract(p.xyx*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
    mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
float cloud(vec2 p){
  float sum=0.;
  float a=.53;
  for(int i=0;i<6;i++){
    sum+=noise2(p)*a;
    p=mat2(1.61,1.23,-1.23,1.61)*p+3.2;
    a*=.51;
  }
  return sum;
}
`

export const nebula=common+`
void main(){
  vec3 dir=normalize(ray);
  vec3 mid=cameraPosition-dot(cameraPosition,dir)*dir;
  if(length(mid)>2.1)discard;
  vec3 color=vec3(0.);
  float opacity=0.;
  // Composite translucent slices from the far side toward the camera.
  for(int i=0;i<9;i++){
    float z=(4.-float(i))*.32;
    vec3 p=mid+dir*z;
    float r=length(p*vec3(.88,1.12,1.));
    if(r>1.9)continue;
    vec2 uv=vec2(p.x+.38*p.z,p.y-.31*p.z);
    uv+=.026*vec2(sin(elapsed*.31+p.y*4.),cos(elapsed*.22+p.x*5.));
    float h=cloud(uv*1.7+p.z+vec2(3.,8.));
    float f=cloud(uv*3.3+h*3.+p.z*1.45);
    float gas=smoothstep(.23,.91,f+.33*h-.15);
    float fade=1.-smoothstep(.46,1.88,r-.3*(h-.5));
    float density=fade*gas*.48;
    vec3 hue=mix(vec3(.27,.075,.54),vec3(.95,.18,.27),smoothstep(.22,.7,h));
    if(alternate){
      hue=mix(vec3(.025,.37,.55),vec3(1.35,.62,.19),smoothstep(.35,.7,h));
      float x=p.x+.26*p.y+.24*(f-.5);
      float edge=min(max(abs(x+.43)-.195,p.y-.63),min(max(abs(x)-.154,p.y-.23),max(abs(x-.38)-.12,p.y-.03)));
      edge+=.24*(h-.5)+.1*p.y+.18*(noise2(uv*13.)-.5)+.055*sin(20.*x);
      hue+=vec3(1.,.52,.18)*exp(-abs(edge)*34.);
      if(edge<0.&&p.z>-.16){
        hue*=.065+.24*gas;
        density=fade*.68;
      }
    }else{
      hue=mix(hue,vec3(.44,.83,1.45),1.-smoothstep(.14,.9,r+.85*(f-.5)));
      hue+=vec3(1.5,1.4,1.7)*exp(-r*r*12.);
    }
    color=mix(color,hue*(.18+gas*1.33),density);
    opacity=mix(opacity,1.,density);
  }
  gl_FragColor=vec4(color,opacity*.88);
}`

export const blackHole=common+`
void main(){
  vec3 dir=normalize(ray);
  vec3 eye=normalize(cameraPosition);
  vec3 right=normalize(cross(vec3(0.,1.,0.),eye));
  vec3 up=cross(eye,right);
  vec3 offset=cameraPosition-dir*dot(cameraPosition,dir);
  vec2 p=vec2(dot(offset,right),dot(offset,up));
  float r=length(p);
  if(r>2.35)discard;
  float radius=alternate?.55:.45;
  float incline=max(.048,abs(eye.y));
  float x=p.x;
  // Warp the far edge into an arc. This is a visual cue, not ray tracing.
  float arc=sqrt(max(0.,1.-pow(min(1.,abs(x)/(radius*1.36)),2.)));
  float warp=lens?arc*radius*(1.-incline)*1.19:0.;
  float y=(p.y-warp*smoothstep(-.03,.12,p.y)+warp*.84*smoothstep(.02,.24,-p.y));
  float disk=length(vec2(x,y/incline));
  float theta=atan(y/incline,x)+atan(eye.x,eye.z);
  float t=theta+elapsed*.44/(.3+disk);
  float dust=cloud(vec2(disk*12.+sin(t*3.)*.27,cos(t)*2.+sin(t*4.)));
  float band=sin(disk*109.+dust*11.+sin(t*5.));
  float power=(.32+dust*dust*1.8+.14*band)*(1.-smoothstep(.62,2.04,disk));
  power*=smoothstep(radius*.72,radius*1.24,disk);
  power*=1.-.56*x;
  vec3 tint=alternate?vec3(1.,.34,.085):vec3(1.,.58,.22);
  vec3 color=tint*power+vec3(.92,.84,.68)*pow(max(0.,power),3.)*.36;
  float rim=abs(r-radius);
  color+=tint*(.24*exp(-rim*5.)+.75*exp(-rim*58.));
  color+=vec3(1.,.92,.72)*exp(-rim*235.);
  float mask=smoothstep(radius-.012,radius+.004,r);
  color*=mask;
  gl_FragColor=vec4(color,max(1.-mask,clamp(power*1.4+exp(-rim*10.),0.,1.)));
}`
