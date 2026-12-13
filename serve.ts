// Small local-only static server, serving exactly game/.
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('./game/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{const url=new URL(req.url??'/', 'http://127.0.0.1');const file=resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));if(!file.startsWith(resolve(root)+sep)){res.writeHead(403).end();return;}if(!(await stat(file)).isFile())throw Error('not file');res.writeHead(200,{'Content-Type':types[extname(file)]??'application/octet-stream','Cache-Control':'no-store'});res.end(await readFile(file));}catch{res.writeHead(404).end('Not found');}});
server.listen(Number(process.env.PORT??8080),'127.0.0.1',()=>console.log('Lantern Tide: http://127.0.0.1:'+String(process.env.PORT??8080)));
