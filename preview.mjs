import {createServer} from 'node:http'
import {readFileSync,existsSync,statSync} from 'node:fs'
import {extname} from 'node:path'
const types={'.jpg':'image/jpeg','.png':'image/png','.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document','.xml':'application/xml'}
createServer((req,res)=>{
 let path = "out"+new URL(req.url,'http://localhost').pathname.replace(/%5B/gi,'[').replace(/%5D/gi,']')
 if(existsSync(path)&&statSync(path).isDirectory())path+="/index.html"
 if(!existsSync(path)){res.writeHead(404);res.end();return}
 res.setHeader('content-type',types[extname(path)]||'text/plain')
 res.end(readFileSync(path))
}).listen(4329,'127.0.0.1',()=>console.log('http://127.0.0.1:4329/'))
