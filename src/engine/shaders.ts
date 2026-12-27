export const vertex = `
varying vec3 world, normalW, local;
varying vec2 tex;
void main(){
  tex=uv;
  local=position;
  world=(modelMatrix*vec4(position,1.)).xyz;
  normalW=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`

const common = `
varying vec3 world, normalW, local;
varying vec2 tex;
uniform vec3 sun, tint, axis;
uniform float power;
float bands(float r){
  float grain=.88+.065*sin(184.*r)+.05*cos(56.*r)+.035*sin(427.*r);
  float density=smoothstep(1.21,1.55,r)*.72+.17;
  density*=1.-.35*smoothstep(1.91,1.98,r);
  return grain*density*smoothstep(1.18,1.24,r)*(1.-smoothstep(2.19,2.23,r))
    * smoothstep(.018,.036,abs(r-1.945))*smoothstep(.001,.009,abs(r-2.139));
}
`

// Plane intersection in world space keeps the rings aligned while the globe spins.
export const surface = common + `
uniform sampler2D dayMap, nightMap;
uniform bool hasNight;
uniform int kind;
void main(){
  vec3 n=normalize(normalW), view=normalize(cameraPosition-world);
  float mu=dot(n,sun);
  float daylight=smoothstep(-.16,.16,mu);
  vec3 base=texture2D(dayMap,tex).rgb;
  float shadow=1.;
  if(kind==2){
    float slope=dot(sun,axis);
    if(abs(slope)>.001){
      float t=-dot(world,axis)/slope;
      if(t>0. && mu>-.08){
        vec3 hit=world+sun*t;
        float r2=dot(hit,hit);
        if(r2>1.18*1.18 && r2<2.23*2.23) shadow=1.-.82*bands(sqrt(r2));
      }
    }
    base*=vec3(1.04,.96,.87);
  }
  if(kind==1) base*=vec3(1.08,.88,.77);
  float diffuse=pow(max(.0,mu+.08),kind==1?.83:.68);
  vec3 col=base*(.026+power*daylight*diffuse*shadow);
  if(kind==0){
    float sea=smoothstep(.01,.12,base.b-base.r);
    float glint=pow(max(dot(reflect(-sun,n),view),0.),46.);
    col+=power*daylight*sea*glint*vec3(.56,.67,.73);
    if(hasNight){
      // Take gradients before pixels diverge, preserving mip selection at the terminator.
      vec2 dx=dFdx(tex), dy=dFdy(tex);
      if(mu<.01){
        vec3 lights=textureGrad(nightMap,tex,dx,dy).rgb;
        col+=max(lights-vec3(.003),vec3(0.))*(1.-smoothstep(-.32,.01,mu))*vec3(2.8,2.1,1.4);
      }
    }
  }
  float rim=pow(1.-clamp(dot(n,view),0.,1.),3.);
  col+=tint*rim*smoothstep(-.32,.5,mu)*power*(kind==0?.62:.24);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`

export const clouds = common + `
uniform sampler2D cloudMap;
void main(){
  float mu=dot(normalize(normalW),sun);
  float light=smoothstep(-.15,.15,mu);
  float shade=pow(max(.0,mu+.12),.58);
  float mask=texture2D(cloudMap,tex).r;
  gl_FragColor=vec4(vec3(.02+power*shade*light),mask*.88);
  #include <colorspace_fragment>
}`

export const halo = common + `
void main(){
  vec3 view=normalize(cameraPosition-world);
  float facing=max(0.,-dot(normalize(normalW),view));
  vec3 tangent=normalize(world-dot(world,view)*view);
  float scatter=smoothstep(-.38,.65,dot(tangent,sun));
  float edge=smoothstep(.0,.29,facing);
  float density=edge*edge*edge*edge;
  vec3 color=mix(tint,vec3(1.,.42,.18),.19*(1.-scatter));
  gl_FragColor=vec4(color,density*scatter*power*.54);
  #include <colorspace_fragment>
}`

export const rings = common + `
void main(){
  float opacity=bands(length(local.xy));
  float along=dot(world,sun);
  float miss=length(world-along*sun);
  float shadow=along<0.?smoothstep(.96,1.04,miss):1.;
  vec3 dust=mix(vec3(.34,.27,.22),vec3(.86,.73,.54),opacity);
  gl_FragColor=vec4(dust*(.045+shadow*power*.78),opacity);
  #include <colorspace_fragment>
}`
