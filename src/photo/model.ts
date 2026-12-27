import type {Planet} from '../workshop/model'
import type {Body} from '../gravity/model'

export type Subject={
  name:string,pose?:number[],target?:number[],spin?:number,stars?:boolean,lens?:boolean,
  planet?:Planet,bodies?:Body[],elapsed?:number
}
export const frames=['16:9','9:16','1:1','21:9']
export function dimensions(frame:string,high:boolean){
  const unit=[120,120,1440,96][frames.indexOf(frame)]
  return frame.split(':').map(n=>Number(n)*unit*(high?2:1))
}
export const looks={
  Cinematic:{exposure:15,bloom:35,contrast:110,saturation:112,temperature:-8},
  Natural:{exposure:0,bloom:0,contrast:100,saturation:100,temperature:0},
  Dramatic:{exposure:24,bloom:60,contrast:128,saturation:138,temperature:18},
  Monochrome:{exposure:18,bloom:22,contrast:116,saturation:0,temperature:0},
}
export type Grade=typeof looks.Natural
export const attribution='AETHER - Solar System Scope / INOVE, https://www.solarsystemscope.com/textures/ (CC BY 4.0 https://creativecommons.org/licenses/by/4.0/). Adapted with lighting, framing, color grading and procedural effects.'
export type Photo={id:string,name:string,blob:Blob,credit:string,width:number,height:number}

// Insert a standard PNG tEXt chunk just before IEND. The credit stays off the pixels.
export async function creditPng(blob:Blob,credit:string){
  const signature=new DataView(await blob.slice(0,8).arrayBuffer())
  const end=new DataView(await blob.slice(-12).arrayBuffer())
  if(blob.size<45||signature.getUint32(0)!==0x89504e47||signature.getUint32(4)!==0x0d0a1a0a||
    end.getUint32(4)!==0x49454e44)throw Error('Invalid PNG')
  const data=new TextEncoder().encode('tEXtDescription\0'+credit)
  let crc=-1
  for(const byte of data){
    crc^=byte
    for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  const chunk=new Uint8Array(data.length+8)
  const view=new DataView(chunk.buffer)
  view.setUint32(0,data.length-4)
  chunk.set(data,4)
  view.setUint32(data.length+4,~crc)
  return new Blob([blob.slice(0,-12),chunk,blob.slice(-12)],{type:'image/png'})
}

export async function gallery(change?:Photo|string){
  const db=await new Promise<IDBDatabase>((resolve,reject)=>{
    const request=indexedDB.open('aether.photography',1)
    request.onupgradeneeded=()=>request.result.createObjectStore('photos',{keyPath:'id'})
    request.onerror=()=>reject(Error('Gallery unavailable'))
    request.onblocked=()=>{
      request.onsuccess=()=>request.result.close()
      reject(Error('Gallery blocked'))
    }
    request.onsuccess=()=>resolve(request.result)
  })
  try{
    return await new Promise<Photo[]>((resolve,reject)=>{
      const tx=db.transaction('photos',change?'readwrite':'readonly')
      const store=tx.objectStore('photos')
      if(typeof change==='string')store.delete(change)
      else if(change)store.put(change)
      const list=store.getAll()
      tx.oncomplete=()=>resolve(list.result.reverse())
      tx.onabort=()=>reject(tx.error)
    })
  }finally{db.close()}
}
