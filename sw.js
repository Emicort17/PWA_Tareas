const CACHE_NAME = 'work-list-pwa-v2';

const appShellAssets = [
    '/PWA_Tareas/',
    '/PWA_Tareas/index.html',
    '/PWA_Tareas/app.js'
];

self.addEventListener('install', event => {
    console.log('[SW] ⚙️ Instalando y precacheando el App Shell...');
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            console.log('[SW] 🗂️ Precachando recursos del App Shell...');
            return cache.addAll(appShellAssets);
        })
            .then(() => self.skipWaiting()) 
    );
});
self.addEventListener('activate', event => {
    console.log('[SW] 🚀 Service Worker Activado.');
    event.waitUntil(self.clients.claim());
});