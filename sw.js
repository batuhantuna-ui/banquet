// Çevrimdışı katman. vite.config.ts sürümü ve dosya listesini doldurup dist-web/sw.js olarak yazar.
const ONEK = 'banquet-';
const DEPO = ONEK + "1eaa1b47add3";
const DOSYALAR = ["./","assets/cinzel-latin-400-normal-DnUIPmzd.woff2","assets/cinzel-latin-700-normal-Dkw14w9r.woff2","assets/cinzel-latin-ext-400-normal-XQK_CSAr.woff2","assets/cinzel-latin-ext-700-normal-C24KFjuG.woff2","assets/eb-garamond-cyrillic-400-normal-DDLP67lu.woff2","assets/eb-garamond-cyrillic-600-normal-CHfC3jm-.woff2","assets/eb-garamond-cyrillic-ext-400-normal-o8fRvAFQ.woff2","assets/eb-garamond-cyrillic-ext-600-normal-cjIjEMm6.woff2","assets/eb-garamond-greek-400-normal-CVAbzS9p.woff2","assets/eb-garamond-greek-600-normal--vWuDlyL.woff2","assets/eb-garamond-greek-ext-400-normal-K8pwR3tn.woff2","assets/eb-garamond-greek-ext-600-normal-B6KG6Acg.woff2","assets/eb-garamond-latin-400-normal-BCNrxLz_.woff2","assets/eb-garamond-latin-600-normal-DHwxsLHv.woff2","assets/eb-garamond-latin-ext-400-normal-o4A__6QZ.woff2","assets/eb-garamond-latin-ext-600-normal-CrweTMKz.woff2","assets/eb-garamond-vietnamese-400-normal-CLvJdMEL.woff2","assets/eb-garamond-vietnamese-600-normal-Dmi8L14S.woff2","assets/great-vibes-cyrillic-400-normal-C-wcqNJs.woff2","assets/great-vibes-cyrillic-ext-400-normal-CKQhgFwn.woff2","assets/great-vibes-latin-400-normal-q5-78SH_.woff2","assets/great-vibes-latin-ext-400-normal-CsjMq8GN.woff2","assets/great-vibes-vietnamese-400-normal-a2O3jU53.woff2","assets/index-D4WL-yhh.css","assets/index-DeLCEu7m.js","assets/web-BLqdEztd.js","assets/web-BXsSAmTZ.js","assets/web-D6D5DCMR.js","manifest.webmanifest","simge-180.png","simge-192.png","simge-512.png"];

self.addEventListener('install', (e) => {
  // Biri bile inmezse kurulum sayılmaz; eski sürüm çalışmaya devam eder, sonraki açılışta yeniden denenir.
  e.waitUntil(
    caches.open(DEPO)
      .then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((l) => Promise.all(l.filter((k) => k.startsWith(ONEK) && k !== DEPO).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const sayfa = e.request.mode === 'navigate';
  // liste.html (moderatörün cevap sayfası) uygulamanın parçası değil: hep internetten açılır
  if (new URL(e.request.url).pathname.endsWith('/liste.html')) return;
  e.respondWith(
    caches.open(DEPO)
      .then((c) => c.match(sayfa ? './' : e.request, { ignoreSearch: true }))
      .then((y) => y || fetch(e.request)),
  );
});
