import {useLayoutEffect,useMemo,useRef,type RefObject} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {DoubleSide,FramebufferTexture,LinearFilter,Mesh,MeshLambertMaterial,OrthographicCamera,PerspectiveCamera,PlaneGeometry,ShaderMaterial,Spherical,Vector2 } from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {Stars} from '../engine/Stars'
import {World} from '../solar/Bodies'
import {planets} from '../solar/system'
import {catalog} from '../discover/catalog'
import {Field} from '../discover/Field'
import {vertex,blackHole,nebula} from '../discover/shaders'
import {World as Design} from '../workshop/Scene'
import {Orb} from '../gravity/Scene'
import type {Grade,Subject} from './model'

export type CameraAPI={move:(key:string)=>void,shoot:(w:number,h:number)=>Promise<Blob>}
type Props={subject:Subject,grade:Grade,fov:number,roll:number,x:number,y:number,
  api:RefObject<CameraAPI|null>,lost:()=>void,ready:()=>void}
// Resolve narrow dust bands and the planet's shadow at print resolution.
function Dust(){
  return <mesh rotation-x={-Math.PI/2}>
    <ringGeometry args={[1.18,2.22,256]}/>
    <shaderMaterial transparent side={DoubleSide} depthWrite={false}
      vertexShader={`varying vec3 local;
        void main(){local=vec3(position.x,0.,-position.y);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
      fragmentShader={`varying vec3 local;
        void main(){
          float r=length(local);
          float bands=.8+.07*sin(91.*r)+.06*cos(234.*r)+.1*sin(485.*r);
          float alpha=r<1.4?.32:r<1.87?.94:r<1.94?.09:r<2.16?.65:.28;
          vec3 light=normalize(vec3(-6.,3.,2.));
          float shadow=length(local-light*min(0.,dot(light,local)));
          vec3 tint=mix(vec3(.5,.46,.42),vec3(.93,.83,.67),smoothstep(1.4,1.8,r));
          gl_FragColor=vec4(tint*bands*(.19+.81*smoothstep(.94,1.06,shadow)),alpha);
        }`}/>
  </mesh>
}

const noop=()=>{}
function SubjectView({subject:s}:{subject:Subject}){
  const index=planets.findIndex(p=>p.name===s.name)
  const entry=catalog.find(d=>d.name===s.name)
  const command=useRef(noop)
  const uniforms=useMemo(()=>({
    elapsed:{value:s.elapsed??0},alternate:{value:entry?.slug==='m87'||entry?.slug==='eagle'},lens:{value:s.lens??true},
  }),[s,entry])
  if(s.planet)return <Design planet={s.planet} playing={false} command={command} lost={noop} loaded={noop} photoSpin={s.spin??0}/>
  return <>
    <color attach="background" args={['#040811']}/>
    {s.stars!==false&&<Stars count={5000}/>}
    <ambientLight intensity={.24}/>
    <directionalLight intensity={2.6} position={[-6,3,2]}/>
    {index>=0&&<>
      <group rotation-y={s.spin??0}><World key={index} planet={planets[index]} index={index} segments={128} detail/></group>
      {index===5&&<Dust/>}
    </>}
    {entry&&(entry.category==='Galaxies'||entry.category==='Star clusters'?
      <group rotation-z={entry.slug==='andromeda'?.35:0}><group rotation-y={s.spin??0}>
        <Field entry={entry} scale={1}/>
      </group></group>:<mesh frustumCulled={false} renderOrder={1}>
        <planeGeometry args={[2,2]}/>
        <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={entry.category==='Black holes'?blackHole:nebula}
          depthWrite={false} depthTest={false} transparent premultipliedAlpha/>
      </mesh>)}
    {s.bodies?.map(b=><Orb key={b.id} b={b} active={false} pick={noop}/>)}
  </>
}

// Grade the rendered pixels in display space. Sample bright neighbors for a soft halo.
function processing(){
  const material=new ShaderMaterial({
    uniforms:{source:{value:null},stepUV:{value:new Vector2()},exposure:{value:0},contrast:{value:1},
      saturation:{value:1},bloom:{value:0},temperature:{value:0}},
    vertexShader:`varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`varying vec2 coord;
      uniform sampler2D source;
      uniform vec2 stepUV;
      uniform float exposure,contrast,saturation,bloom,temperature;
      void main(){
        vec3 c=texture2D(source,coord).rgb;
        vec3 light=vec3(0.);
        for(int i=1;i<=16;i++){
          float a=float(i)*2.4;
          vec3 tap=texture2D(source,coord+stepUV*vec2(cos(a),sin(a))*float(i)).rgb;
          light+=max(tap-.42,0.);
        }
        c=(c+light*bloom*.06)*exp2(exposure);
        c*=vec3(1.+temperature,1.,1.-temperature);
        c=(c-.18)*contrast+.18;
        c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,saturation);
        vec3 highlights=max(c-.65,0.);
        c=min(c,vec3(.65))+.35*(1.-exp(-highlights/.35));
        gl_FragColor=vec4(c,1.);
      }`,
    depthTest:false,depthWrite:false
  })
  const quad=new Mesh(new PlaneGeometry(2,2),material)
  quad.frustumCulled=false
  return {quad,material,view:new OrthographicCamera(),lens:new PerspectiveCamera()}
}

function Camera({subject,grade,fov,roll,x,y,api,lost,ready}:Props){
  const {gl,camera,scene,invalidate}=useThree()
  const pass=useMemo(processing,[])
  const orbit=useRef<OrbitControls|null>(null)
  const preview=useRef<FramebufferTexture|null>(null)
  const reported=useRef(false)
  useLayoutEffect(()=>()=>{
    pass.quad.geometry.dispose()
    pass.material.dispose()
    preview.current?.dispose()
    preview.current=null
  },[pass])
  useLayoutEffect(()=>{
    const control=new OrbitControls(camera,gl.domElement)
    orbit.current=control
    const entry=catalog.find(d=>d.name===subject.name)
    const angle=entry?.slug==='andromeda'?1.12:entry?.slug==='whirlpool'?.43:
      entry?.category==='Black holes'?1.32:entry?Math.PI/2:1.29
    control.enablePan=false
    control.minDistance=subject.bodies ? .2 : 1.12
    control.maxDistance=500
    control.target.fromArray(subject.target??[0,0,0])
    if(subject.pose)camera.position.fromArray(subject.pose)
    else camera.position.setFromSphericalCoords(entry?5.65:subject.name==='Saturn'?5.05:4,angle,0)
    control.update()
    control.saveState()
    reported.current=false
    const draw=()=>invalidate()
    control.addEventListener('change',draw)
    gl.domElement.addEventListener('webglcontextlost',lost)
    draw()
    return ()=>{
      control.removeEventListener('change',draw)
      gl.domElement.removeEventListener('webglcontextlost',lost)
      control.dispose()
    }
  },[subject,camera,gl,lost,invalidate])

  function draw(w:number,h:number,texture:FramebufferTexture){
    const {lens,material,quad,view}=pass
    lens.copy(camera as PerspectiveCamera)
    lens.fov=fov
    lens.aspect=w/h
    lens.rotateZ(roll*Math.PI/180)
    lens.translateX(x/100)
    lens.translateY(y/100)
    lens.updateProjectionMatrix()
    scene.traverse(obj=>{
      if('material' in obj&&obj.material instanceof ShaderMaterial&&obj.material.uniforms.scale)
        obj.material.uniforms.scale.value=h/500
    })
    gl.render(scene,lens)
    gl.copyFramebufferToTexture(texture)
    const u=material.uniforms
    u.source.value=texture
    u.stepUV.value.set(.001*h/w,.001)
    for(const key of Object.keys(grade) as (keyof Grade)[])u[key].value=grade[key]/100
    gl.render(quad,view)
  }
  useFrame(()=>{
    const {width:w,height:h}=gl.domElement
    if(!preview.current||preview.current.image.width!==w||preview.current.image.height!==h){
      preview.current?.dispose()
      preview.current=new FramebufferTexture(w,h)
      preview.current.magFilter=LinearFilter
    }
    draw(w,h,preview.current)
    gl.domElement.dataset.pose=camera.position.toArray().join(',')
    if(!reported.current){
      let loaded=true
      if(['Saturn','Earth','Mars'].includes(subject.name)){
        loaded=false
        scene.traverse(obj=>{if(obj instanceof Mesh&&obj.material instanceof MeshLambertMaterial&&obj.material.map)loaded=true})
      }
      if(loaded){reported.current=true;ready()}
    }
  },1)
  useLayoutEffect(()=>{
    invalidate()
    api.current={
      move(key){
        const control=orbit.current!
        if(key==='Home'){control.reset();return}
        const pose=new Spherical().setFromVector3(camera.position.sub(control.target))
        if(key==='ArrowLeft')pose.theta-=.17
        if(key==='ArrowRight')pose.theta+=.17
        if(key==='ArrowUp')pose.phi-=.15
        if(key==='ArrowDown')pose.phi+=.15
        if(key==='+')pose.radius*=.85
        if(key==='-')pose.radius/=.85
        camera.position.setFromSpherical(pose.makeSafe()).add(control.target)
        control.update()
      },
      async shoot(w,h){
        const ctx=gl.getContext()
        const limit=Math.min(gl.capabilities.maxTextureSize,ctx.getParameter(ctx.MAX_RENDERBUFFER_SIZE))
        if(!reported.current||ctx.isContextLost()||Math.max(w,h)>limit)throw Error('GPU limit')
        const size=gl.getSize(new Vector2()),ratio=gl.getPixelRatio()
        const texture=new FramebufferTexture(w,h)
        texture.magFilter=LinearFilter
        try{
          gl.setDrawingBufferSize(w,h,1)
          if(ctx.drawingBufferWidth!==w||ctx.drawingBufferHeight!==h)throw Error('Buffer unavailable')
          draw(w,h,texture)
          const error=ctx.getError()
          if(error!==ctx.NO_ERROR||ctx.isContextLost())throw Error('GPU error '+error)
          // toBlob takes a snapshot synchronously. Restore the preview before encoding completes.
          return new Promise<Blob>((resolve,reject)=>gl.domElement.toBlob(blob=>blob?resolve(blob):reject(Error('PNG encoding failed')),'image/png'))
        }finally{
          pass.material.uniforms.source.value=preview.current
          texture.dispose()
          gl.setDrawingBufferSize(size.x,size.y,ratio)
          invalidate()
        }
      }
    }
    return ()=>{api.current=null}
  })
  return <SubjectView subject={subject}/>
}

export default function View(props:Props){
  return <Canvas frameloop="demand" dpr={[1,1.35]} gl={{antialias:false,alpha:false}}
    camera={{position:[0,0,5],near:.01,far:1000}}>
    <Camera {...props}/>
  </Canvas>
}
