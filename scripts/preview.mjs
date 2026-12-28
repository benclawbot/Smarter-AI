import http from 'node:http';import worker from '../worker/index.js';
const args=process.argv.slice(2); const port=Number(args.includes('--port')?args[args.indexOf('--port')+1]:(process.env.PORT||5173));
http.createServer(async (req,res)=>{try{const r=await worker.fetch(new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers}),{},{});res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}catch(e){res.writeHead(500);res.end('Preview error')}}).listen(port,'0.0.0.0',()=>console.log('Smarter AI preview '+port));
