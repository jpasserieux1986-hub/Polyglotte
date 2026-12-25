const info=typeof BUILD==='undefined'?{version:'dev',assets:['/index.html'],hashes:{},bytes:0}:BUILD;
const CACHE='polyglotte-offline-'+info.version;
const ownCaches=async()=> (await caches.keys()).filter(k=>k.startsWith('polyglotte-')&&k!==CACHE);
const core=info.assets.filter(p=>p==='/index.html'||p==='/manifest.webmanifest'||p==='/polyglotte-icon.svg'||/^\/assets\/index-[^/]+\.(js|css)$/.test(p));
let warming=null;
async function digest(response){
 const bytes=await response.clone().arrayBuffer();
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(b=>b.toString(16).padStart(2,'0')).join('');
}
async function fromPrevious(path,names){
 const expected=info.hashes?.[path];if(!expected)return null;
 for(const name of names){
  const old=await caches.open(name),response=await old.match(path);
  if(response&&response.ok){try{if(await digest(response)===expected)return response;}catch{}}
 }
 return null;
}
async function fill(path,cache,previous){
 if(await cache.match(path))return;
 const reused=await fromPrevious(path,previous);
 if(reused){await cache.put(path,reused);return;}
 const response=await fetch(new Request(path,{cache:'reload',credentials:'same-origin',redirect:'follow'}));
 if(!response.ok||new URL(response.url).origin!==self.location.origin)throw Error('Asset not available');
 // Check downloaded static data against the build. The host can add HTML
 // metadata to index, so validate its content type instead of its bytes.
 if(path==='/index.html'){
  if(!response.headers.get('content-type')?.includes('text/html')||!(await response.clone().text()).includes('content="'+info.version+'"'))throw Error('Invalid offline page');
 }else if(info.hashes?.[path]&&await digest(response)!==info.hashes[path])throw Error('Asset version mismatch');
 await cache.put(path,response);
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE),previous=await ownCaches();
 // The current interface is installed first; large optional book files do
 // not block the new service worker. Identical cached assets are reused.
 try{await Promise.all(core.map(path=>fill(path,cache,previous)));}
 catch(error){await caches.delete(CACHE);throw error;}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function state(cache){
 const ready=(await Promise.all(info.assets.map(p=>cache.match(p)))).every(Boolean);
 return {ready,bytes:info.bytes,version:info.version};
}
async function warm(){
 if(warming)return warming;
 warming=(async()=>{
  const cache=await caches.open(CACHE),previous=await ownCaches();
  const missing=[];for(const path of info.assets)if(!await cache.match(path))missing.push(path);
  // Limit concurrency, and leave the old copy intact until the new one is
  // complete. Any failed transfer will be resumed on the next online check.
  for(let i=0;i<missing.length;i+=4)await Promise.allSettled(missing.slice(i,i+4).map(path=>fill(path,cache,previous)));
  const current=await state(cache);
  if(current.ready)await Promise.all(previous.map(name=>caches.delete(name)));
  return current;
 })().finally(()=>{warming=null;});
 return warming;
}
self.addEventListener('message',event=>{
 if(event.data==='OFFLINE_STATUS')event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const current=await state(cache);event.ports[0]?.postMessage({...current,downloading:!current.ready&&self.navigator.onLine!==false});
  if(!current.ready&&self.navigator.onLine!==false){
   const finished=await warm();event.ports[0]?.postMessage(finished);
  }
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(['/actualiser.html','/sw.js','/offline-assets.json'].includes(url.pathname)){
  event.respondWith(fetch(req,{cache:'no-store',redirect:'manual'}));return;
 }
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(req.mode==='navigate'){
   // Never replace an online authentication failure with a private cached page.
   try{return await fetch(req,{cache:'no-store',redirect:'manual'});}
   catch(error){
    if(self.navigator.onLine!==false)return Response.error();
    return await cache.match('/index.html')||Response.error();
   }
  }
  const cached=await cache.match(req);if(cached)return cached;
  const path=url.pathname;
  if(!url.search&&info.assets.includes(path)){
   try{await fill(path,cache,await ownCaches());const response=await cache.match(path);if(response)return response;}catch{}
  }
  return fetch(req);
 })());
});
