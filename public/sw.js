// Self-destructing service worker.
// A previous project on this origin (localhost:3000 or the old deployment)
// registered a service worker; browsers keep requesting /sw.js afterwards,
// causing 404 noise. Serving this no-op worker answers that request and
// immediately unregisters itself, cleaning up old registrations.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", async () => {
  await self.registration.unregister();
  const clients = await self.clients.matchAll();
  clients.forEach((client) => client.navigate(client.url));
});
