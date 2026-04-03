self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("medcalendar-cache").then(cache => {
      return cache.addAll([
        "index.html",
        "login.html",
        "signup.html",
        "calendar.html",
        "members.html",
        "manifest.json"
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});