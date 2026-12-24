import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { summarize, surface, type Mode, type Planet } from './study'

export type Command = 'left' | 'right' | 'up' | 'down' | 'near' | 'far' | 'focus'
type Props = {
  mode: Mode
  planet: Planet
  moving: boolean
  command: RefObject<(action: Command) => void>
  report: (message: string) => void
  lost: () => void
}

function Stars() {
  const positions = useMemo(() => {
    let seed = 57
    function random() {
      seed = seed * 16807 % 2147483647
      return seed / 2147483647
    }
    const data = new Float32Array(18000)
    for (let i = 0; i < data.length; i += 3) {
      new T.Vector3().setFromSphericalCoords(25 + random()*40,
        Math.acos(2*random()-1), random()*Math.PI*2).toArray(data, i)
    }
    return data
  }, [])
  return <points>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
    <pointsMaterial color="#c4dbff" size={.115} transparent opacity={.78} />
  </points>
}

const vertex = `
varying float facing;
varying vec2 plane;
void main(){
  vec4 view = modelViewMatrix * vec4(position,1.);
  facing = dot(normalize(normalMatrix*normal),normalize(-view.xyz));
  plane = position.xy;
  gl_Position = projectionMatrix * view;
}`

function Atmosphere({planet, mode}: Pick<Props,'planet'|'mode'>) {
  const uniforms = useMemo(() => ({
    tint: {value: new T.Color(planet.tint)},
    intensity: {value: mode === 'b' ? 1.35 : .65},
  }), [planet, mode])
  return <mesh scale={1.055}>
    <sphereGeometry args={[1,96,64]} />
    <shaderMaterial transparent depthWrite={false} side={T.BackSide} blending={T.AdditiveBlending}
      uniforms={uniforms} vertexShader={vertex} fragmentShader={`
        uniform vec3 tint;
        uniform float intensity;
        varying float facing;
        void main(){
          float glow = pow(smoothstep(0.,.34,-facing),3.);
          gl_FragColor=vec4(tint,glow*intensity);
        }`} />
  </mesh>
}

function Rings() {
  return <mesh rotation-x={-Math.PI/2}>
    <ringGeometry args={[1.19,2.22,192]} />
    <shaderMaterial side={T.DoubleSide} transparent depthWrite={false} vertexShader={vertex}
      fragmentShader={`
        varying vec2 plane;
        void main(){
          float r=length(plane);
          float bands=.78+.08*sin(86.*r)+.06*sin(350.*r)+.06*sin(19.*r);
          float gap=smoothstep(.015,.035,abs(r-1.94));
          float density=smoothstep(1.19,1.56,r)*.65+.22;
          gl_FragColor=vec4(vec3(1.,.88,.68)*bands,density*gap);
        }`} />
  </mesh>
}

function World({planet, mode, moving, report}: Props) {
  const earth = planet.name === 'Earth'
  const saturn = planet.name === 'Saturn'
  const [map, clouds] = useLoader(T.TextureLoader, earth ?
    [surface(planet), '/maps/2k_earth_clouds.jpg'] : [surface(planet)])
  map.colorSpace = T.SRGBColorSpace
  const spin = useRef<T.Group>(null)
  const samples = useRef<number[]>([])
  const elapsed = useRef(0)
  const profile = useMemo(() => location.search.includes('profile'), [])
  useEffect(() => {
    samples.current = []
    elapsed.current = 0
    performance.mark('world-loaded')
    return () => {
      map.dispose()
      clouds?.dispose()
    }
  }, [map, clouds])
  useFrame(({gl}, dt) => {
    if (moving && spin.current) spin.current.rotation.y += Math.min(dt,.1)*.055
    if (profile) performance.mark('orbit-frame')
    const frames = samples.current
    frames.push(dt*1000)
    elapsed.current += dt
    if (elapsed.current >= 1) {
      elapsed.current = 0
      const {fps,p95} = summarize(frames)
      const {render,memory} = gl.info
      gl.domElement.dataset.resources = JSON.stringify({
        calls: render.calls, triangles: render.triangles,
        textures: memory.textures, geometries: memory.geometries,
        width: gl.domElement.width, height: gl.domElement.height,
      })
      report(fps+' FPS · '+p95+' ms P95')
      frames.length = 0
    }
  })
  return <group rotation={[.21,0,saturn ? -.36 : -.19]}>
    <group ref={spin} rotation-y={-1.95}>
      <mesh>
        <sphereGeometry args={[1,96,64]} />
        <meshStandardMaterial map={map} roughness={.86} />
      </mesh>
      {clouds && <mesh scale={1.007}>
        <sphereGeometry args={[1,96,64]} />
        <meshLambertMaterial alphaMap={clouds} transparent opacity={.86} depthWrite={false} />
      </mesh>}
    </group>
    <Atmosphere mode={mode} planet={planet} />
    {saturn && <Rings />}
  </group>
}

function Rig({command, mode, planet, moving, lost}: Props) {
  const {camera, gl, size} = useThree()
  const controls = useRef<OrbitControls | null>(null)
  useLayoutEffect(() => {
    const orbit = new OrbitControls(camera, gl.domElement)
    controls.current = orbit
    orbit.enablePan = false
    orbit.minDistance = 1.55
    orbit.maxDistance = 40
    const narrow = Math.min(1,size.width/size.height)
    const distance = (mode === 'b' ? 3.05 : 4.35) *
      (planet.name === 'Saturn' ? (narrow < 1 ? 2.15 : 1.55) : 1) / narrow
    function focus() {
      camera.position.set(0,.12,distance)
      orbit.update()
    }
    focus()
    command.current = action => {
      if (action === 'focus') return focus()
      const pose = new T.Spherical().setFromVector3(camera.position)
      if (action === 'left') pose.theta -= .18
      if (action === 'right') pose.theta += .18
      if (action === 'up') pose.phi -= .15
      if (action === 'down') pose.phi += .15
      if (action === 'near') pose.radius *= .88
      if (action === 'far') pose.radius /= .88
      camera.position.setFromSpherical(pose.makeSafe())
      orbit.update()
    }
    gl.domElement.addEventListener('webglcontextlost', lost)
    return () => {
      orbit.dispose()
      gl.domElement.removeEventListener('webglcontextlost', lost)
      controls.current = null
    }
  }, [camera, command, gl, lost, mode, planet, size.width, size.height])
  useFrame((_, delta) => {
    const orbit = controls.current
    if (!orbit) return
    orbit.autoRotate = moving && mode === 'b'
    orbit.autoRotateSpeed = .33
    orbit.update(Math.min(delta,.1))
  })
  return null
}

export default function Scene(props: Props) {
  const film = props.mode === 'b'
  return <Canvas dpr={[1,1.5]} camera={{ fov: 40, position:[0,0,5] }}
    gl={{antialias:true, alpha:true}} fallback={<p>WebGL unavailable</p>}>
    <Rig {...props} />
    <Stars />
    <ambientLight intensity={film ? .055 : .48} />
    <directionalLight position={film ? [-5,2,-1] : [-4,3,3]} intensity={film ? 5 : 3.3}
      color={film ? '#ffe2bb' : '#fffafa'} />
    <Suspense fallback={null}><World key={props.planet.name} {...props} /></Suspense>
  </Canvas>
}
