'use strict';
/* Service worker do Farol: deixa o app abrir sem internet.
   Só guarda arquivos do próprio site. Pedidos ao servidor (Supabase) e às fontes nunca passam pelo cache. */
const V='trilha-v21';
const SHELL=['./','index.html','app.js','nuvem.js','config.js','tema.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-32.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  /* capas e ícones: do cache primeiro (não mudam) */
  if(/\/(covers|icons)\//.test(u.pathname)){
    e.respondWith(caches.open(V).then(async c=>{
      const hit=await c.match(r);if(hit)return hit;
      const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res;
    }));
    return;
  }
  /* o app: rede primeiro, pra pegar atualizações; sem internet, a última cópia */
  e.respondWith(
    fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):new Request(r,{cache:'no-cache'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error())))
  );
});
