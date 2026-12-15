const CACHE_VERSION="v17";
const SHELL="shahdhairyah-shell-"+CACHE_VERSION, ASSETS="shahdhairyah-assets-"+CACHE_VERSION;
self.addEventListener("install",event=>event.waitUntil(caches.open(SHELL).then(cache=>cache.addAll(["/","/index.html","/logo-192.png","/manifest.json"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("shahdhairyah-")&&![SHELL,ASSETS].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=="GET"||url.origin!==self.location.origin||url.pathname.startsWith("/api/")||url.pathname.endsWith(".pdf")||request.headers.has("range"))return;
 if(request.mode==="navigate"){
  event.respondWith(fetch(request).then(async response=>{if(response.ok&&response.headers.get("content-type")?.includes("text/html")){const cache=await caches.open(SHELL);await cache.put("/index.html",response.clone());}return response;}).catch(async()=>await caches.match("/index.html")||Response.error()));return;
 }
 if(!/^\/assets\/.+-[A-Za-z0-9_-]{6,}\.(js|css|woff2?)$/.test(url.pathname))return;
 event.respondWith((async()=>{const cache=await caches.open(ASSETS),cached=await cache.match(request);if(cached)return cached;const response=await fetch(request);if(response.ok&&response.type==="basic")await cache.put(request,response.clone());return response;})());
});
