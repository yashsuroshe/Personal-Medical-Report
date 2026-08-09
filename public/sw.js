const CACHE_NAME = 'medvault-pwa-cache-v1'
const urlsToCache = [
    '/',
    '/index.html',
    '/src/main.jsx',
    '/src/App.jsx',
    '/src/pages/LandingPage.jsx',
    '/src/pages/DashboardPage.jsx',
    '/src/pages/NewReportPage.jsx',
    '/src/pages/ReportsPage.jsx',
    '/src/pages/ReportDetailPage.jsx',
    '/src/pages/SettingsPage.jsx',
    '/src/pages/LoginPage.jsx',
    '/src/pages/SignupPage.jsx',
    '/src/components/chat/ChatWidget.jsx',
    '/src/styles/index.css',
    '/favicon.svg',
    '/manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => response || fetch(event.request))
    );
});

self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (!cacheWhitelist.includes(cacheName)) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
