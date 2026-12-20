const cacheName='coach-video-lite-a1d6f9583fdc02a',files=["index.html","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-BNH3wbQD.css","assets/index-g_SPkwmp.js","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/palla-DqskbZ3k.svg","assets/pose_landmarker_full-aY7wfCS8.task","assets/servizio-BKvzOMQs.webp","assets/vision_wasm_module_internal-UfujEv7M.wasm"];
// Only cache the static release. Neither movies nor the embedded player enter this cache.
const base=self.registration.scope
const assets=files.map(file=>new URL(file,base).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))
})()))
// The default waiting phase keeps the old version usable during an analysis.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('coach-video-lite-')&&key!==cacheName)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return
  const url=new URL(e.request.url)
  const key=url.origin+url.pathname===base?base+'index.html':url.href
  if(assets.includes(key))e.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(key))||fetch(e.request)))
})
