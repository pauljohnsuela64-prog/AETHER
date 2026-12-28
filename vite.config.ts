import { releasePages } from './release.config.ts'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { promisify } from 'node:util'
import { brotliCompress } from 'node:zlib'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'

// Canvas registers the entire THREE namespace. Limit that registration only,
// leaving named imports in Fiber internals, controls and our scenes untouched.
const catalogue:Plugin={
  name:'canvas-catalogue',
  enforce:'pre',
  apply:'build',
  resolveId(source,importer){
    if(source==='three' && importer?.endsWith('/@react-three/fiber/dist/react-three-fiber.esm.js')){
      return resolve(import.meta.dirname,'src/engine/catalogue.ts')
    }
  },
}

// Ship sidecars for static hosts. Keep ordinary assets for gzip-only clients.
const compress=promisify(brotliCompress)
const compressed:Plugin={
  name:'static-brotli',
  async writeBundle({dir},bundle){
    if(!dir)return
    // Vite finalizes module preload references after generateBundle.
    await Promise.all(Object.values(bundle).map(async output=>{
      if(output.type!=='chunk'||output.code.length<8192)return
      const file=resolve(dir,output.fileName)
      await writeFile(file+'.br',await compress(await readFile(file)))
    }))
  },
  configurePreviewServer(server){
    const root=resolve(server.config.root,server.config.build.outDir)
    server.middlewares.use((req,res,next)=>{
      const file=req.url?.match(/^\/(assets\/[\w.-]+\.js)(?:\?.*)?$/)?.[1]
      if(!file||req.method!=='GET')return next()
      res.setHeader('Vary','Accept-Encoding')
      if(!req.headers['accept-encoding']?.split(',').some(value=>value.trim()==='br'))return next()
      readFile(resolve(root,file+'.br')).then(bytes=>{
        res.setHeader('Content-Type','text/javascript')
        res.setHeader('Content-Encoding','br')
        res.end(bytes)
      },()=>next())
    })
  },
}

export default defineConfig({
  plugins: [react(), catalogue, compressed, releasePages],
  build: { license: { fileName: 'THIRD-PARTY-LICENSES.md' } },
  test: { include: ['src/**/*.test.{ts,tsx}'] },
})
