// Portable, loopback-only viewer. No dependencies, auth sessions or model calls.
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../workspace/',import.meta.url)), port=Number(process.env.PORT||5173);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpeg':'image/jpeg'};
createServer(async(req,res)=>{
 try{
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(pathname==='/api/auth-status'){res.writeHead(503,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({error:'Sites identity authentication is not available in this standalone viewer.'}));return}
  if(['/signin-with-chatgpt','/signout-with-chatgpt','/callback'].includes(pathname)){res.writeHead(501,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'});res.end('ChatGPT identity sign-in is provided by Sites hosting. It is not configured in this standalone viewer. Return to http://localhost:'+port+'/#chat-demo');return}
  const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root)||!(await stat(file)).isFile()){res.writeHead(404);res.end('Not found');return}
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(await readFile(file));
 }catch{res.writeHead(404);res.end('Not found')}
}).listen(port,'127.0.0.1',()=>console.log(`FSM local viewer: http://localhost:${port}\nChatGPT sign-in and live AI are unavailable in this standalone viewer.`));
