importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: 'AIzaSyA2sFZNteJBhOOjuYFtQyDiyFhgBEbp1IM',
    authDomain: 'mebifarm-4fec1.firebaseapp.com',
    projectId: 'mebifarm-4fec1',
    storageBucket: 'mebifarm-4fec1.firebasestorage.app',
    messagingSenderId: '1088897763277',
    appId: '1:1088897763277:web:73b8f5c202a59dcbfca684',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const url = payload?.fcmOptions?.link || payload?.data?.url || payload?.data?.link || "/";
    self.registration.showNotification(
        payload.notification?.title || "Notification",
        {
            body: payload.notification?.body,
            icon: "/favicon.ico",
            data: {
                url,
            }
        }
    );
});

self.addEventListener("notificationClick", (event) => {
    event.notification.close();
    const url = event.notification.data?.url || "/";
    event.waitUntil(
        clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if (client.url === url && "focus" in client) {
                return client.focus();
                }
            }
            if (clients.openWindow) {
                return clients.openWindow(url);
            }
        })
    );
})