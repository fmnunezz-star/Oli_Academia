const CACHE_NAME = 'oli-academia-v24';

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './apple-touch-icon.png',
        './icon-192.png',
        './icon-512.png',
        './images/hub/piano.webp',
        './images/hub/dibujo.webp',
        './images/hub/matematicas.webp',
        './images/hub/espacio.webp',
        './images/hub/refugio.webp',
        './images/piano/academia.webp',
        './images/piano/libre.webp',
        './images/piano/juego.webp',
        './images/dibujo/galeria.webp',
        './images/dibujo/anime/rostro-frontal-paso-30.webp',
        './images/dibujo/anime/ojos-brillantes-paso-30.webp',
        './images/dibujo/anime/rostro-tres-cuartos-paso-30.webp',
        './images/dibujo/anime/sonrisa-picara-paso-30.webp',
        './images/dibujo/anime/mirada-estrellitas-paso-30.webp',
        './images/dibujo/anime/cara-sorpresa-paso-30.webp',
        './images/dibujo/anime/bob-viento-paso-30.webp',
        './images/dibujo/anime/coletas-gemelas-paso-30.webp',
        './images/dibujo/anime/pelo-largo-trenza-paso-30.webp',
        './images/dibujo/anime/rodetes-dobles-paso-30.webp',
        './images/dibujo/anime/uniforme-paz-paso-30.webp',
        './images/dibujo/anime/pose-salto-paso-30.webp',
        './images/dibujo/anime/pose-sentada-paso-30.webp',
        './images/dibujo/anime/pose-vestido-paso-30.webp',
        './images/dibujo/anime/gatito-anime-paso-30.webp',
        './images/dibujo/anime/perrito-esponjoso-paso-30.webp',
        './images/dibujo/anime/conejito-flores-paso-30.webp',
        './images/dibujo/anime/chica-con-perrito-paso-30.webp',
        './images/dibujo/cuentos/princesa-estrellas-paso-30.webp',
        './images/dibujo/cuentos/gatito-corona-paso-30.webp',
        './images/dibujo/cuentos/castillo-nubes-paso-30.webp',
        './images/dibujo/cuentos/hada-flores-paso-30.webp',
        './images/dibujo/cuentos/unicornio-cuento-paso-30.webp',
        './images/dibujo/cuentos/princesa-gatito-paso-30.webp'
      ])
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // HTTP Range (206) requests and video streams must bypass Cache API matching
  // so iPad Safari media range playback works reliably and the offline cache stays lightweight.
  if (
    event.request.headers.has('range') ||
    url.pathname.includes('/videos/') ||
    url.pathname.endsWith('.mp4') ||
    url.pathname.endsWith('.webm')
  ) {
    return;
  }

  // Content-hashed Vite JS/CSS bundles and piano audio samples are immutable static assets:
  // serve cache-first for 0ms boot & instant offline playback on iPad.
  if (
    url.pathname.includes('/assets/') ||
    url.pathname.includes('/samples/') ||
    url.pathname.endsWith('.mp3')
  ) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((response) => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => Response.error());
      })
    );
    return;
  }

  // Illustrated WebP/PNG/SVG assets: serve stale-while-revalidate so step-by-step drawing
  // transitions and Hub cards paint instantaneously while refreshing quietly in background.
  if (
    url.pathname.includes('/images/') ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.svg')
  ) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const refreshPromise = fetch(event.request)
          .then((response) => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || refreshPromise;
      })
    );
    return;
  }

  const isDocument =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('manifest.json');

  // Always bypass stale HTTP cache on HTML/navigation so new GitHub Pages deploys arrive immediately on iPad,
  // while still falling back to offline cache when Wi-Fi is off.
  const networkFetch = isDocument
    ? fetch(event.request, { cache: 'no-cache' })
    : fetch(event.request);

  event.respondWith(
    networkFetch
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          return isDocument ? caches.match('./index.html') : Response.error();
        })
      )
  );
});
