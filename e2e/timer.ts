// Only the diagnostic browser context wraps WebGL. The matrix never installs these hooks.
export function installProbe(){
  const proto=WebGL2RenderingContext.prototype
  const draws=proto.drawElements
  const arrays=proto.drawArrays
  const shaderSource=proto.shaderSource
  const attach=proto.attachShader
  const use=proto.useProgram
  const shaders=new WeakMap<WebGLShader,string>()
  const programs=new WeakMap<WebGLProgram,string>()
  let pass=''
  proto.shaderSource=function(shader,source){
    if(source.includes('gl_FragColor')){
      const kind=source.includes('cloudMap')?'cloud':source.includes('float scatter=')?'halo':
        source.includes('float miss=')?'rings':source.includes('dayMap')?'surface':'other'
      shaders.set(shader,kind)
    }
    return shaderSource.call(this,shader,source)
  }
  proto.attachShader=function(program,shader){
    const name=shaders.get(shader)
    if(name) programs.set(program,name)
    return attach.call(this,program,shader)
  }
  proto.useProgram=function(program){
    pass=program?programs.get(program)??'unknown':'none'
    return use.call(this,program)
  }
  const data:Record<string,number[]>={}
  const queue:{name:string,q:WebGLQuery}[]=[]
  let ext: {TIME_ELAPSED_EXT:number,GPU_DISJOINT_EXT:number}|null=null
  let active=false
  let disjoint=0
  function measure(gl:WebGL2RenderingContext,name:string,draw:()=>void){
    if(!active){draw();return}
    ext??=gl.getExtension('EXT_disjoint_timer_query_webgl2')
    if(!ext) throw Error('No asynchronous GPU timer')
    const q=gl.createQuery()!
    gl.beginQuery(ext.TIME_ELAPSED_EXT,q)
    draw()
    gl.endQuery(ext.TIME_ELAPSED_EXT)
    queue.push({name,q})
  }
  proto.drawElements=function(mode,count,type,offset){
    measure(this,pass,()=>draws.call(this,mode,count,type,offset))
  }
  proto.drawArrays=function(mode,first,count){
    measure(this,mode===this.POINTS?'stars':pass,()=>arrays.call(this,mode,first,count))
  }
  function collect(){
    const gl=document.querySelector('canvas')?.getContext('webgl2')
    if(!gl || !ext) return
    const invalid=gl.getParameter(ext.GPU_DISJOINT_EXT)
    if(invalid) disjoint++
    while(queue.length){
      const {name,q}=queue[0]
      if(!invalid&&!gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE)) break
      if(!invalid) (data[name]??=[]).push(gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6)
      queue.shift()
      gl.deleteQuery(q)
    }
  }
  Object.assign(window,{probe:async()=>{
    const timer=setInterval(collect,120)
    active=true
    await new Promise(r=>setTimeout(r,4000))
    active=false
    await new Promise(r=>setTimeout(r,350))
    clearInterval(timer)
    collect()
    return {data,disjoint,pending:queue.length}
  }})
}
