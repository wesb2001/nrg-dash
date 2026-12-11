const C='gameroom-v1';const FILES=["./", "index.html", "games.json", "manifest.json", "icon-192.png", "icon-512.png", "games/balloon.html", "games/bboya-kokkok.html", "games/cards.html", "games/carrot.html", "games/kkokko.html", "games/olibird.html", "games/penguin.html", "games/toto-fishing.html", "games/yumyum.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok&&(r.type==='basic'||r.type==='cors')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
