// يخلي البرنامج يفتح من غير نت
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.open('bebo').then(async c=>{
  try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
  catch(err){return (await c.match(e.request))||Response.error()}
 }));
});
