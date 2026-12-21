const cacheName='coach-video-lite-26773f3c467ca2d',files=["index.html","manifest.webmanifest","icon-192.png","icon-512.png","assets/barlow-400-latin-DygnOwyn.woff2","assets/barlow-700-latin-B_0g9oET.woff2","assets/barlow-condensed-400-latin-DjMkYGFH.woff2","assets/barlow-condensed-700-latin-DDMez4TK.woff2","assets/index-BmTddAiV.js","assets/index-hnXwo_FM.css","assets/ort-wasm-simd-threaded-qh98TCA_.wasm","assets/palla-DqskbZ3k.svg","assets/person-Cz3P9HJv.onnx","assets/pose_landmarker_full-aY7wfCS8.task","assets/pose_landmarker_heavy-D8hmlYcW.task","assets/racket-CTz8LUda.onnx","assets/vision_wasm_module_internal-UfujEv7M.wasm","pro/index.json"];
// Only cache the static release. Neither movies nor the embedded player enter this cache.
const base=self.registration.scope
const assets=files.map(file=>new URL(file,base).href)
// Precache a pezzi: ogni file entra da solo nella cache nuova. I file con l'hash nel nome
// (assets/) arrivano dalla versione precedente se ci sono già; se l'installazione si
// interrompe, al tentativo successivo si scarica solo quello che manca.
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  const have=new Set((await cache.keys()).map(r=>r.url))
  const todo=assets.filter(url=>!have.has(url))
  let next=0
  async function worker(){
    while(next<todo.length){
      const url=todo[next++]
      const old=url.startsWith(base+'assets/')?await caches.match(url):undefined
      const response=old??await fetch(new Request(url,{cache:'reload'}))
      if(!response.ok)throw Error('Download non riuscito: '+url)
      await cache.put(url,response)
    }
  }
  await Promise.all([worker(),worker(),worker()])
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('coach-video-lite-')&&key!==cacheName)await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('message',e=>{
  if(e.data==='versione')e.source?.postMessage({versione:cacheName})
  // La pagina chiede di aggiornare solo all'avvio, senza un video aperto. Con altre
  // finestre aperte si aspetta che vengano chiuse: non si cambia versione sotto un'analisi.
  // includeUncontrolled: questo worker è ancora in attesa, le finestre aperte non sono «sue».
  if(e.data==='aggiorna')e.waitUntil((async()=>{
    if((await self.clients.matchAll({type:'window',includeUncontrolled:true})).length<=1)await self.skipWaiting()
    else e.source?.postMessage({rifiutato:true})
  })())
})
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return
  const url=new URL(e.request.url)
  const key=url.origin+url.pathname===base?base+'index.html':url.href
  if(assets.includes(key))e.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(key))||fetch(e.request)))
})
