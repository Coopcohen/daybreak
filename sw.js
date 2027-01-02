/* Page: network first, the saved copy after a second, offline, or when the host answers with an error. Photos, older papers and lessons: saved once fetched. Audio goes straight to the network. */
const V='newsflash-dd09faaa0c',D='newsflash-data',SHELL=['./','./manifest.webmanifest','./icons/icon-192.png','./fonts/inter.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==D).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/audio\/|latest\.json$/.test(u.pathname))return;
 if(/\/(img|e|l)\//.test(u.pathname)){e.respondWith(caches.open(D).then(c=>{const net=fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n});return u.pathname.includes('/img/')?c.match(e.request).then(r=>r||net):net.catch(()=>c.match(e.request).then(r=>r||Response.error()))}));return}
 if(/\/(fonts|icons)\//.test(u.pathname)){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c))}return n})));return}
 const fb=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined));
 e.respondWith(new Promise(res=>{let done=0;const fin=r=>{if(!done&&r){done=1;res(r)}};fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));fin(n)}else fb().then(r=>fin(r||n))}).catch(()=>fb().then(r=>fin(r||Response.error())));if(e.request.mode==='navigate')setTimeout(()=>fb().then(fin),1000)}))});
