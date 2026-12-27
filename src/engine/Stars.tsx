import {useMemo} from 'react'
import {Color, Vector3} from 'three'

export function Stars({count}:{count:number}) {
  const [positions,colors]=useMemo(()=>{
    // Each tier is a prefix of the same seeded field. Allocate only that prefix.
    const point=new Vector3()
    const axis=new Vector3(0,0,1)
    const warm=new Color('#ffdfa8')
    const cool=new Color('#c1daff')
    const color=new Color()
    const points=new Float32Array(count*3)
    const rgb=new Float32Array(count*3)
    let seed=731
    const random=()=> (seed=seed*16807%2147483647)/2147483647
    for(let i=0;i<count;i++){
      // Uniform solid angle, with a sparse inclined band and multiple depths.
      const z=i%4 ? random()*2-1 : (random()+random()-1)*.32
      point.setFromSphericalCoords(30+random()*56,Math.acos(z),random()*2*Math.PI)
        .applyAxisAngle(axis,.49).toArray(points,i*3)
      color.copy(random()<.2?warm:cool)
        .multiplyScalar(.035+Math.pow(random(),5)*.9).toArray(rgb,i*3)
    }
    return [points,rgb]
  },[count])
  return <points>
    <bufferGeometry key={count}>
      <bufferAttribute attach="attributes-position" args={[positions,3]}/>
      <bufferAttribute attach="attributes-color" args={[colors,3]}/>
    </bufferGeometry>
    <pointsMaterial vertexColors size={.125} sizeAttenuation transparent opacity={.84} depthWrite={false}/>
  </points>
}
