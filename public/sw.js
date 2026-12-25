const info=typeof BUILD==='undefined'?{version:'dev',assets:['/index.html'],bytes:0}:BUILD;
const CACHE='polyglotte-offline-'+info.version;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{await cache.addAll(info.assets.map(path=>new Request(path,{cache:'reload'})));}
 catch(error){await caches.delete(CACHE);throw error;}
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('polyglotte-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();

})()));
self.addEventListener('message',event=>{
 if(event.data==='OFFLINE_STATUS') event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const ready=(await Promise.all(info.assets.map(p=>cache.match(p)))).every(Boolean);
 event.ports[0]?.postMessage({ready,bytes:info.bytes,version:info.version});
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 const url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(['/actualiser.html','/sw.js','/offline-assets.json'].includes(url.pathname)){
  event.respondWith(fetch(req,{cache:'no-store',redirect:'manual'}));return;
 }
 event.respondWith((async()=>{
 const cache=await caches.open(CACHE);
 if(req.mode==='navigate'){
  // Respect authentication, redirects and HTTP errors when connected.
  // Manual redirect preserves the browser's Vercel sign-in navigation.
  try{return await fetch(req,{cache:'no-store',redirect:'manual'});}
  catch(error){
   // Offline access is deliberately opt-in. Do not mask an online
   // authentication failure with previously cached private content.
   if(self.navigator.onLine!==false)return Response.error();
   return await cache.match('/index.html')||Response.error();
  }
 }
 return await cache.match(req)||fetch(req);
 })());
});
