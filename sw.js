const V="a0fcfd8e80",C="yunnan-"+V,F=["./","voice.json?v="+V,"manifest.webmanifest","icon.png","licenses.txt","peerjs.min.js","asr/ort.wasm.min.js","asr/ort-wasm-simd.wasm","asr/encoder.onnx","asr/decoder.onnx","asr/joiner.onnx"];
let up=false;const ok=new Set();
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"no-cache"})))).then(()=>self.skipWaiting())));
// a newer game replaces an older one by itself: pages that know how wait for the title screen, older pages are reloaded
self.addEventListener("activate",e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x!==C&&x.startsWith("yunnan-"));await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();if(old.length)setTimeout(tellAll,50)})()));
async function tellAll(){const l=await self.clients.matchAll({type:"window"});for(const c of l)c.postMessage("new");await new Promise(r=>setTimeout(r,1200));for(const c of l)if(!ok.has(c.id))try{await c.navigate(c.url)}catch(e){}}
self.addEventListener("message",e=>{if(e.data==="ok"&&e.source)ok.add(e.source.id)});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  // the page itself: the newest copy when online, the saved one when offline or slow
  if(r.mode==="navigate"&&/^\/(index.html)?$/.test(new URL(r.url).pathname))return e.respondWith((async()=>{const c=await caches.open(C),hit=()=>c.match("./");const net=fetch("./",{cache:"no-cache"}).then(x=>x.ok?x:Promise.reject(0));try{return await Promise.race([net,new Promise((a,b)=>setTimeout(b,4000))])}catch(x){return await hit()||net}})());
  e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
