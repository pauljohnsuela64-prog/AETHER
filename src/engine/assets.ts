import {useEffect, useState} from 'react'
import {RedFormat, SRGBColorSpace, Texture} from 'three'
import {scenes, type Body} from './catalog'

// Five known URLs bound the decoded image cache. Never retain GPU texture instances here.
const images = new Map<string,Promise<HTMLImageElement>>()
function imageFor(url:string) {
  const cached = images.get(url)
  if(cached) return cached
  const image = new Image()
  image.src=url
  const decoded=image.decode().then(()=>image).catch(error=>{
    images.delete(url)
    throw error
  })
  images.set(url,decoded)
  return decoded
}

export function useMaps(body:Body,surfaceOnly=false) {
  const [maps,setMaps]=useState<Texture[]>([])
  const [failed,fail]=useState(false)
  useEffect(()=>{
    let active=true
    const owned:Texture[]=[]
    const paths=scenes[body].maps
    function publish(url:string,image:HTMLImageElement){
      const texture=new Texture(image)
      // The cloud shader reads only red. Upload an R8 mask instead of RGBA8.
      if(url.includes('clouds')) texture.format=RedFormat
      else texture.colorSpace=SRGBColorSpace
      // Filtering is part of Three's texture cache key. Changing it forces a full upload.
      texture.anisotropy=4
      texture.needsUpdate=true
      owned.push(texture)
      setMaps([...owned])
    }
    async function load(){
      const surface=await imageFor(paths[0])
      if(!active)return
      publish(paths[0],surface)
      if(surfaceOnly)return
      // Start details together, but publish in shader slot order even if night wins.
      const details=paths.slice(1).map(url=>imageFor(url).catch(()=>null))
      for(const [index,pending] of details.entries()){
        const image=await pending
        if(!active)return
        if(!image)throw Error('Detail map decoding failed')
        publish(paths[index+1],image)
      }
    }
    load().catch(()=>{if(active) fail(true)})
    return ()=>{
      active=false
      for(const texture of owned) texture.dispose()
    }
  },[body,surfaceOnly])
  if(failed) throw Error('Map decoding failed')
  return maps
}
