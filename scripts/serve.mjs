import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
const port=Number(process.env.PORT||4173);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.ttf':'font/ttf','.json':'application/json'};
try{await stat(path.join(dist,'index.html'))}catch{console.error('Build ausente. Execute npm run build antes de apresentar.');process.exit(1)}
const open=()=>{if(process.argv.includes('--open'))spawn('explorer.exe',[`http://127.0.0.1:${port}`],{stdio:'ignore',detached:true}).unref()};
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://127.0.0.1');
  if(url.pathname==='/__health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('fim-do-socialismo')}
  const pathname=decodeURIComponent(url.pathname);
  let file=pathname==='/config.js'?path.join(root,'public','config.js'):path.resolve(dist,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(dist+path.sep)&&file!==path.join(root,'public','config.js')){res.writeHead(403);return res.end()}
  const data=await readFile(file);res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(data);
 }catch{res.writeHead(404);res.end('Arquivo nao encontrado')}
});
server.on('error',async e=>{if(e.code==='EADDRINUSE'){try{const r=await fetch(`http://127.0.0.1:${port}/__health`);if(await r.text()==='fim-do-socialismo'){open();return}}catch{}console.error(`Porta ${port} ocupada por outro programa.`)}else console.error(e.message);process.exitCode=1});
server.listen(port,'127.0.0.1',()=>{console.log(`Apresentacao pronta: http://127.0.0.1:${port}\nMantenha esta janela aberta. Ctrl+C para encerrar.`);open()});
