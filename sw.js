const V='gg-33067da317',N=36
const part=i=>'g'+String(i).padStart(2,'0')+'.bin'
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith('gg-')&&k!==V)await caches.delete(k)
await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
if(!new URL(e.request.url).pathname.endsWith('/play.html'))return
let i=0,reader=null,cache=null
const raw=new ReadableStream({async pull(c){
cache??=await caches.open(V)
for(;;){
if(!reader){
if(i>=N){c.close();return}
const url=new URL(part(i++),self.registration.scope).href
const r=await cache.match(url)||await fetch(url,{cache:'no-cache'})
if(!r.ok)throw new Error(url)
reader=r.body.getReader()
}
const {done,value}=await reader.read()
if(done){reader=null;continue}
c.enqueue(value)
return
}
}})
e.respondWith(new Response(raw.pipeThrough(new DecompressionStream('gzip')),{headers:{'Content-Type':'text/html; charset=utf-8'}}))
})
