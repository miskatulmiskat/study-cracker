// Study Cracker service worker v17
// Opens instantly from cache (straight to the black Welcome screen, no
// waiting on the network), then quietly fetches the newest version in the
// background so updates still arrive on their own.
const CACHE = "study-cracker-v17";
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/miskatul.jpg",
  "icons/logo-v2.png",
  "icons/icon-144-v2.png",
  "icons/icon-180-v2.png",
  "icons/icon-192-v2.png",
  "icons/icon-384-v2.png",
  "icons/icon-512-v2.png",
  "icons/icon-maskable-192-v2.png",
  "icons/icon-maskable-512-v2.png",
  "assets/reminders/card-01.png",
  "assets/reminders/card-02.png",
  "assets/reminders/card-03.png",
  "assets/reminders/card-04.png",
  "assets/reminders/card-05.png",
  "assets/reminders/card-06.png",
  "assets/reminders/card-07.png",
  "assets/reminders/card-08.png",
  "assets/reminders/card-09.png",
  "assets/reminders/card-10.png"
];

self.addEventListener("install", (e) => {
  // Cache each file on its own: one missing file must never block
  // installation or offline use of the whole app.
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(ASSETS.map((a) => c.add(a))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function refresh(request, cacheKey) {
  return fetch(request).then((res) => {
    if (res && res.ok && new URL(res.url).origin === location.origin) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(cacheKey || request, copy));
    }
    return res;
  });
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  if (url.pathname.endsWith("/announcement.json")) {
    // Announcements must always be fresh.
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }

  const isPage = e.request.mode === "navigate" ||
    url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");

  if (isPage) {
    // Cache first: the app paints immediately (direct Welcome screen),
    // while the fresh copy downloads behind it for next time / reload.
    e.respondWith(
      caches.match("index.html", { ignoreSearch: true }).then((hit) => {
        const net = refresh(e.request, "index.html").catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // Icons, manifest, etc.: cache first, refresh in the background.
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const net = refresh(e.request).catch(() => hit);
      return hit || net;
    })
  );
});

// ---- Daily funny Bangla reminders: rich card notifications ----
// NOTE (PWA limit): there is no guaranteed exact-time alarm when the app is
// fully closed. We use Notification Triggers (showTrigger) where the browser
// supports them, plus in-service-worker timers and periodic sync as backup.
// A native/Capacitor build with local notifications would be exact.
const POOLS={
 morning:[{t:"শুরু করাটাই সবচেয়ে কঠিন, ৫ মিনিট বসেই দেখো 🚀",img:"assets/reminders/card-01.png"},
  {t:"আজকের ১ ঘণ্টা, আগামীকালের গর্ব 💪",img:"assets/reminders/card-02.png"}],
 evening:[{t:"ফোনটা রাখো, ওই রিল তোমার ক্যারিয়ার বানাবে না 📱",img:"assets/reminders/card-03.png"},
  {t:"আরেকটা রিল দেখলে পরীক্ষার খাতায় রিল-ই আসবে, উত্তর না 😭",img:"assets/reminders/card-04.png"},
  {t:"\"৫ মিনিট রিল দেখি\" বলে ১ ঘণ্টা শেষ? এবার বই খোলো 😂",img:"assets/reminders/card-05.png"},
  {t:"ফোনের চার্জ ১০০%, পড়ার চার্জ ০%! 🔋",img:"assets/reminders/card-06.png"}],
 night:[{t:"এবার একটু বই নিয়ে বসো, বই না পড়লে কিন্তু সুন্দরী বউ পাবে নাহ 😩",img:"assets/reminders/card-07.png"},
  {t:"বাবা সারাদিন খেটে আসে, তোমার কাছে শুধু একটু পড়া চায় ❤️",img:"assets/reminders/card-08.png"}],
 streak:[{t:"আজ না পড়লে স্ট্রিক শেষ, মন খারাপ হবে কিন্তু 💔",img:"assets/reminders/card-09.png"},
  {t:"হিটম্যাপে আজকের ঘরটা এখনো সাদা, সবুজ করে দাও 🟩",img:"assets/reminders/card-10.png"}]};
const SLOTS=[{h:8,pool:"morning"},{h:9,pool:"morning"},{h:17,pool:"evening"},
 {h:20,pool:"night",goalSkip:true},{h:21,pool:"streak",goalSkip:true}];
function idbGet(){return new Promise(res=>{
 try{const req=indexedDB.open("studycracker",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("kv");
  req.onerror=()=>res(null);
  req.onsuccess=()=>{try{const g=req.result.transaction("kv")
   .objectStore("kv").get("notify");
   g.onsuccess=()=>res(g.result||null);g.onerror=()=>res(null)}
   catch(e){res(null)}}}catch(e){res(null)}})}
function idbPut(state){return new Promise(res=>{
 try{const req=indexedDB.open("studycracker",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("kv");
  req.onerror=()=>res();
  req.onsuccess=()=>{try{const tx=req.result.transaction("kv","readwrite");
   tx.objectStore("kv").put(state,"notify");
   tx.oncomplete=()=>res();tx.onerror=()=>res()}catch(e){res()}}}
 catch(e){res()}})}
const pad2=n=>String(n).padStart(2,"0");
const dsOf=d=>d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate());
let timers=[];
function pick(pool,last){let m=pool[Math.floor(Math.random()*pool.length)];
 if(pool.length>1){let guard=0;while(m.t===last&&guard++<8)
  m=pool[Math.floor(Math.random()*pool.length)]}return m}
async function anyVisible(){const list=await clients.matchAll(
 {type:"window",includeUncontrolled:true});
 return list.some(c=>c.visibilityState==="visible")}
async function showReminder(slot){
 if(await anyVisible())return;               // never while app is open
 const st=await idbGet();if(!st||!st.on)return;
 const today=dsOf(new Date());
 if(slot.goalSkip&&(st.days&&st.days[today]||0)>=(st.goal||120))return;
 const m=pick(POOLS[slot.pool],st.lastMsg);
 st.lastMsg=m.t;await idbPut(st);
 await self.registration.showNotification("Study Cracker",{
  body:m.t,icon:"icons/icon-192-v2.png",badge:"icons/icon-192-v2.png",
  image:m.img,tag:"sc-reminder-"+slot.h,renotify:false,
  data:{url:"./?view=timer"}})}
async function scheduleAll(){
 timers.forEach(clearTimeout);timers=[];
 const st=await idbGet();if(!st||!st.on)return;
 const now=new Date(),today=dsOf(now);
 for(const slot of SLOTS){
  const when=new Date(now);when.setHours(slot.h,0,0,0);
  if(when<=now)when.setDate(when.getDate()+1);
  if(slot.goalSkip&&dsOf(when)===today&&
     (st.days&&st.days[today]||0)>=(st.goal||120))continue;
  const m=pick(POOLS[slot.pool],st.lastMsg);
  const opts={body:m.t,icon:"icons/icon-192-v2.png",
   badge:"icons/icon-192-v2.png",image:m.img,
   tag:"sc-reminder-"+slot.h,renotify:false,data:{url:"./?view=timer"}};
  if("showTrigger" in Notification.prototype&&typeof TimestampTrigger!=="undefined"){
   try{opts.showTrigger=new TimestampTrigger(when.getTime());
    await self.registration.showNotification("Study Cracker",opts);
    continue}catch(e){}}
  const delay=when-now;
  if(delay<2147483647)timers.push(setTimeout(()=>showReminder(slot),delay));
 }}
async function cancelAll(){timers.forEach(clearTimeout);timers=[];
 try{const list=await self.registration.getNotifications(
  {includeTriggered:true});
  list.filter(n=>n.tag&&n.tag.startsWith("sc-reminder"))
   .forEach(n=>n.close())}catch(e){}}
self.addEventListener("periodicsync",e=>{
 if(e.tag==="sc-reminder")e.waitUntil(scheduleAll())});
self.addEventListener("message",e=>{
 if(!e.data)return;
 if(e.data.type==="sc-schedule")e.waitUntil(scheduleAll());
 if(e.data.type==="sc-cancel")e.waitUntil(cancelAll())});
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 const url=(e.notification.data&&e.notification.data.url)||"./?view=timer";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true})
  .then(list=>{for(const c of list){if("focus" in c){
    if(c.navigate)c.navigate(url).catch(()=>{});return c.focus()}}
   return clients.openWindow(url)}))});
