import { initializeApp } from "firebase/app";
import {
    getMessaging,
    getToken,
    isSupported,
    onMessage,
} from "firebase/messaging";
import { AppDispatch } from "@/redux/store/store";
import { fetchNotificationsAsync } from "@/redux/store/slices/notification/notification.action";
import { fetchNotificationCountAsync } from "@/redux/store/slices/notification/notification.action";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY!,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN!,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID!,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET!,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID!,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID!,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID!
};

const app = initializeApp(firebaseConfig);
export async function requestNotificationPermission() {
    const supported = await isSupported();

    if (!supported) {
        return null;
    }

    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
        return null;
    }

    const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js");

    const messaging = getMessaging(app);

    const token = await getToken(messaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!,
        serviceWorkerRegistration: registration,
    });

    return token;
}

export async function getFcmToken(){
    const supported = await isSupported()
    if (!supported) {
        return null
    }
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') {
        return null
    }

    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js')
    const messaging = getMessaging(app)
    const token = await getToken(messaging, {
        vapidKey:process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!,
        serviceWorkerRegistration: registration,
    })
    return token
}

export async function listenForegroundMessage(
  dispatch: AppDispatch,
  onMessageReceived?: (payload: any) => void
) {
  const supported = await isSupported();

  if (!supported) return undefined;

  const messaging = getMessaging(app);

  return onMessage(messaging, (payload) => {
    console.log("Foreground message:", payload);

    dispatch(fetchNotificationsAsync({ page: 1, page_size: 10 }));
    dispatch(fetchNotificationCountAsync());

    if (onMessageReceived) {
      onMessageReceived(payload);
    }
  });
}

