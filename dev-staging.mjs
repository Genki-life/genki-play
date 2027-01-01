// Serve only the preview build. The separately downloaded backend kit owns Access and TLS.
import https from 'node:https'
import {readFile} from 'node:fs/promises'
import {extname,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const {tlsOptions,createHandler}=await import(pathToFileURL(resolve(process.env.GP_KIT||'frontend-kit','dev.mjs')))
const handle=await createHandler()
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2'}
https.createServer(tlsOptions(),(req,res)=>handle(req,res,async()=>{
 const path=req.url.split('?')[0]
 const file=path==='/'?'/index.html':path
 if(req.method!=='GET'||!/^\/(fonts\/)?[\w-]+\.(html|js|css|svg|woff2)$/.test(file))return res.writeHead(404).end()
 try{
  const data=await readFile(new URL('./dist'+file,import.meta.url))
  res.writeHead(200,{'Content-Type':types[extname(file)],'Cache-Control':'no-store'}).end(data)
 }catch{res.writeHead(404).end()}
})).listen(5173,'127.0.0.1',()=>console.log('https://genkiplay.localhost:5173/'))
