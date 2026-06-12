importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

// dev
firebase.initializeApp({
  apiKey: 'AIzaSyA2sFZNteJBhOOjuYFtQyDiyFhgBEbp1IM',
  authDomain: 'mebifarm-4fec1.firebaseapp.com',
  projectId: 'mebifarm-4fec1',
  storageBucket: 'mebifarm-4fec1.firebasestorage.app',
  messagingSenderId: '1088897763277',
  appId: '1:1088897763277:web:73b8f5c202a59dcbfca684',
});

// prod
// firebase.initializeApp({
//   apiKey: 'AIzaSyBaP_HlVcG3UhSG2CVrxFwIZh7rLrWGAAw',
//   authDomain: 'mebifarm-production.firebaseapp.com',
//   projectId: 'mebifarm-production',
//   storageBucket: 'mebifarm-production.firebasestorage.app',
//   messagingSenderId: '938392484994',
//   appId: '1:938392484994:web:855ef0af29f5b2c372c89b',
// });

const messaging = firebase.messaging();
const getNotificationPath = (data={}) => {
  if (data.type === undefined || data.type === null) return "/";

  switch (data.type) {
    case "Home":
      return "/";
    case "NewsDetail":
      return "/news/";
    case "OrderDetail":
      return "/account?tab=orders&orderCode=";
    case "RecurringOrderDetail":
      return "/account?tab=recurring-order&orderId=";
    case "ProductDetail":
      return "/product/";
    case "VoucherDetail":
      return "/account?tab=voucher";
    case "PromotionDetail":
      return "/product-collection/";
    case "PointsHistory":
      return "/account?tab=points";
    // case DeepLinkType.Other:
    // case "/":
    default:
      return "/";
  }
};

const getNotificationLink = (data={}) => {
  const basePath = getNotificationPath(data);
  if (!data.code) {
    return basePath;
  }

  if (basePath === "/") {
    return basePath;
  }

  if (basePath.endsWith("=") || basePath.endsWith("/")) {
    return `${basePath}${data.code}`;
  }
  return basePath.includes("?") ? `${basePath}&code=${data.code}` : `${basePath}/${data.code}`;
};

// messaging.onBackgroundMessage((payload) => {
//   const url = payload?.fcmOptions?.link || payload?.data?.url || payload?.data?.link || "/";   
//   self.registration.showNotification(
//     payload.notification?.title || "Notification",
//     {
//       body: payload.notification?.body,
//       icon: "/favicon.ico",
//       data: {
//         url,
//       }
//     }
//   );
// });
self.addEventListener('push', (event) => {
    const payload = event.data ? event.data.json() : {};
    const title = payload.notification?.title || "Thông báo mới";

    const notificationOptions = {
        body: payload.notification?.body || "",
        icon: "/favicon.ico",
        image: payload.notification?.image || null, 
        data: {
            type: payload.data?.type || null,
            code: payload.data?.code || null,
            detailedContent: payload.data?.detailedContent || null
        } 
    };
    event.waitUntil(
        self.registration.showNotification(title, notificationOptions)
    );
});

self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    const data = event.notification.data || {}
    const url = getNotificationLink(data);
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