// 승인 알림을 받아 띄우고, 누르면 그 매장 화면을 연다. 아무것도 저장(캐시)하지 않는다
self.addEventListener("push", (e) => {
  const d = e.data?.json() ?? {};
  e.waitUntil(self.registration.showNotification(d.title || "우리 가게 인스타", { body: d.body, icon: "icon-192.png", tag: d.key || "shop", renotify: true, data: { key: d.key } }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const key = e.notification.data?.key, url = new URL(key ? `./#${key}` : "./", self.registration.scope).href;
  e.waitUntil((async () => {
    const open = (await clients.matchAll({ type: "window", includeUncontrolled: true })).find((c) => c.url === url);
    return open ? open.focus() : clients.openWindow(url);
  })());
});
