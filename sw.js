// 離線快取：核心檔（網頁、manifest、圖示）必須全部存好才算安裝成功；
// 住宿照片逐張存，個別失敗不影響安裝，之後頁面詢問狀態時再補存。
// 網頁本身走「先連網、失敗用快取」，其他檔案走「先快取」。
const CACHE = 'cz-hu-at-8417e76aed'
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png']
const PHOTOS = ['./images/stays/a_bb-1.webp', './images/stays/a_bb-2.webp', './images/stays/a_bb-3.webp', './images/stays/a_gardena-1.webp', './images/stays/a_gardena-2.webp', './images/stays/a_gardena-3.webp', './images/stays/a_premier-1.webp', './images/stays/a_premier-2.webp', './images/stays/a_premier-3.webp', './images/stays/a_prince-1.webp', './images/stays/a_prince-2.webp', './images/stays/a_prince-3.webp', './images/stays/ab-1031175823380807093-1.webp', './images/stays/ab-1031175823380807093-2.webp', './images/stays/ab-1031175823380807093-3.webp', './images/stays/ab-1100007422950966966-1.webp', './images/stays/ab-1100007422950966966-2.webp', './images/stays/ab-1100007422950966966-3.webp', './images/stays/ab-1160958972838044467-1.webp', './images/stays/ab-1160958972838044467-2.webp', './images/stays/ab-1160958972838044467-3.webp', './images/stays/ab-1191980717752022057-1.webp', './images/stays/ab-1191980717752022057-2.webp', './images/stays/ab-1191980717752022057-3.webp', './images/stays/ab-1389027942722016025-1.webp', './images/stays/ab-1389027942722016025-2.webp', './images/stays/ab-1389027942722016025-3.webp', './images/stays/ab-1429849355951098239-1.webp', './images/stays/ab-1429849355951098239-2.webp', './images/stays/ab-1429849355951098239-3.webp', './images/stays/ab-1437796825946466813-1.webp', './images/stays/ab-1437796825946466813-2.webp', './images/stays/ab-1437796825946466813-3.webp', './images/stays/ab-1536191284818746944-1.webp', './images/stays/ab-1536191284818746944-2.webp', './images/stays/ab-1536191284818746944-3.webp', './images/stays/ab-1708586818603439797-1.webp', './images/stays/ab-1708586818603439797-2.webp', './images/stays/ab-1708586818603439797-3.webp', './images/stays/ab-22721910-1.webp', './images/stays/ab-22721910-2.webp', './images/stays/ab-22721910-3.webp', './images/stays/ab-24255785-1.webp', './images/stays/ab-24255785-2.webp', './images/stays/ab-24255785-3.webp', './images/stays/ab-29627285-1.webp', './images/stays/ab-29627285-2.webp', './images/stays/ab-29627285-3.webp', './images/stays/ab-43153791-1.webp', './images/stays/ab-43153791-2.webp', './images/stays/ab-43153791-3.webp', './images/stays/ab-51242629-1.webp', './images/stays/ab-51242629-2.webp', './images/stays/ab-51242629-3.webp', './images/stays/ab-5795176-1.webp', './images/stays/ab-5795176-2.webp', './images/stays/ab-5795176-3.webp', './images/stays/ab-6069280-1.webp', './images/stays/ab-6069280-2.webp', './images/stays/ab-6069280-3.webp', './images/stays/b_conti-1.webp', './images/stays/b_conti-2.webp', './images/stays/b_conti-3.webp', './images/stays/b_daily-1.webp', './images/stays/b_daily-2.webp', './images/stays/b_daily-3.webp', './images/stays/b_eliza-1.webp', './images/stays/b_eliza-2.webp', './images/stays/b_eliza-3.webp', './images/stays/b_lime-1.webp', './images/stays/b_lime-2.webp', './images/stays/b_lime-3.webp', './images/stays/bk-aaron-1.webp', './images/stays/bk-aaron-2.webp', './images/stays/bk-aaron-3.webp', './images/stays/bk-amberlyn-1.webp', './images/stays/bk-amberlyn-2.webp', './images/stays/bk-amberlyn-3.webp', './images/stays/bk-arcadie-1.webp', './images/stays/bk-arcadie-2.webp', './images/stays/bk-arcadie-3.webp', './images/stays/bk-baltazar-1.webp', './images/stays/bk-baltazar-2.webp', './images/stays/bk-baltazar-3.webp', './images/stays/bk-corvinhotel-1.webp', './images/stays/bk-corvinhotel-2.webp', './images/stays/bk-corvinhotel-3.webp', './images/stays/bk-escala-1.webp', './images/stays/bk-escala-2.webp', './images/stays/bk-escala-3.webp', './images/stays/bk-gregory-1.webp', './images/stays/bk-gregory-2.webp', './images/stays/bk-gregory-3.webp', './images/stays/bk-habyt-1.webp', './images/stays/bk-habyt-2.webp', './images/stays/bk-habyt-3.webp', './images/stays/bk-hartig-1.webp', './images/stays/bk-hartig-2.webp', './images/stays/bk-hartig-3.webp', './images/stays/bk-jozsef-1.webp', './images/stays/bk-jozsef-2.webp', './images/stays/bk-jozsef-3.webp', './images/stays/bk-leon-1.webp', './images/stays/bk-leon-2.webp', './images/stays/bk-leon-3.webp', './images/stays/bk-little-1.webp', './images/stays/bk-little-2.webp', './images/stays/bk-little-3.webp', './images/stays/bk-masaryk-1.webp', './images/stays/bk-masaryk-2.webp', './images/stays/bk-masaryk-3.webp', './images/stays/bk-povode-1.webp', './images/stays/bk-povode-2.webp', './images/stays/bk-povode-3.webp', './images/stays/bk-res44-1.webp', './images/stays/bk-res44-2.webp', './images/stays/bk-res44-3.webp', './images/stays/bk-retreat-1.webp', './images/stays/bk-retreat-2.webp', './images/stays/bk-retreat-3.webp', './images/stays/bk-rock-1.webp', './images/stays/bk-rock-2.webp', './images/stays/bk-rock-3.webp', './images/stays/bk-threecorners-1.webp', './images/stays/bk-threecorners-2.webp', './images/stays/bk-threecorners-3.webp', './images/stays/bk-tilia-1.webp', './images/stays/bk-tilia-2.webp', './images/stays/bk-tilia-3.webp', './images/stays/bk-urban-1.webp', './images/stays/bk-urban-2.webp', './images/stays/bk-urban-3.webp', './images/stays/bk-zenit-1.webp', './images/stays/bk-zenit-2.webp', './images/stays/bk-zenit-3.webp', './images/stays/bk-zichy-1.webp', './images/stays/bk-zichy-2.webp', './images/stays/bk-zichy-3.webp', './images/stays/c_budapest-1.webp', './images/stays/c_budapest-2.webp', './images/stays/c_budapest-3.webp', './images/stays/c_ck-1.webp', './images/stays/c_ck-2.webp', './images/stays/c_ck-3.webp', './images/stays/c_last-1.webp', './images/stays/c_last-2.webp', './images/stays/c_last-3.webp', './images/stays/c_prague-1.webp', './images/stays/c_prague-2.webp', './images/stays/c_prague-3.webp', './images/stays/c_vienna-1.webp', './images/stays/c_vienna-2.webp', './images/stays/c_vienna-3.webp']
let topUp = null

async function savePhotos(cache) {
  const missing = []
  for (const url of PHOTOS) if (!(await cache.match(url))) missing.push(url)
  let next = 0
  const worker = async () => {
    while (next < missing.length) {
      const url = missing[next++]
      try {
        const response = await fetch(url, { cache: 'no-cache' })
        if (response.ok) await cache.put(url, response)
      } catch {}
    }
  }
  await Promise.all(Array.from({ length: Math.min(6, missing.length) }, worker))
}

async function offlineStatus() {
  const cache = await caches.open(CACHE)
  const core = (await Promise.all(CORE.map(url => cache.match(url)))).every(Boolean)
  const photos = (await Promise.all(PHOTOS.map(url => cache.match(url)))).filter(Boolean).length
  return { type: 'offline-status', core, photos, total: PHOTOS.length, cache: CACHE }
}

async function broadcast() {
  const message = await offlineStatus()
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
  for (const client of windows) client.postMessage(message)
  return message
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(CORE).then(() => savePhotos(cache)))
    .then(() => self.skipWaiting())
    .then(() => broadcast()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim())
    .then(() => broadcast()))
})
self.addEventListener('message', event => {
  if (event.data?.type !== 'offline-status?') return
  const reply = message => event.source?.postMessage(message)
  event.waitUntil(offlineStatus().then(async message => {
    reply(message)
    if (message.photos >= message.total) return
    topUp = topUp || caches.open(CACHE).then(savePhotos).finally(() => { topUp = null })
    await topUp
    reply(await offlineStatus())
  }))
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone()
      caches.open(CACHE).then(cache => cache.put('./index.html', copy))
      return response
    }).catch(() => caches.match('./index.html')))
    return
  }
  event.respondWith(caches.match(request).then(hit => hit || fetch(request).then(response => {
    const pathname = new URL(request.url).pathname
    // 安裝時沒存到的住宿照片，看過一次就補進快取；加密語音檔不預載，僅於有金鑰使用者主動請求時才放行
    if (response.ok && /\/images\/stays\//.test(pathname)) {
      const copy = response.clone()
      caches.open(CACHE).then(cache => cache.put(request, copy))
    }
    return response
  })))
})
