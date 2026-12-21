importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.5/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyD1q2R7-wmSBGm9hVYzP45xH3dACwF7zK8",
  authDomain: "sistem-himapsi.firebaseapp.com",
  projectId: "sistem-himapsi",
  storageBucket: "sistem-himapsi.firebasestorage.app",
  messagingSenderId: "715206376258",
  appId: "1:715206376258:web:bdd65239c861d1234ea6db"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const data = payload.data || {};
  const notif = payload.notification || {};
  const title = notif.title || data.title || "HIMAPSI Chat";
  const body = notif.body || data.body || "Ada pesan koordinasi baru.";
  self.registration.showNotification(title, {
    body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: data.channelId ? `himapsi-${data.channelId}` : "himapsi-chat",
    renotify: true,
    data: { url: data.url || "/" }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
