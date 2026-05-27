"use client";

import {
  listenForegroundMessage,
  requestNotificationPermission,
} from "@/lib/firebase";
import { AppDispatch, RootState } from "@/redux/store/store";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NotificationPopup from "@/components/notification/NotificationPopup";
import { useRouter } from "next/navigation";
import { NotificationPayload } from "@/views/Account/components/Notification/type";

export default function FirebaseProvider() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
  const unsubscribeRef = useRef<(() => void) | null>(null);
  const [activeNotification, setActiveNotification] = useState<NotificationPayload | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;

    const setupFirebase = async () => {
      await requestNotificationPermission();
      if (cancelled) return;
      unsubscribeRef.current?.();
      const unsubscribe = await listenForegroundMessage(dispatch, (payload) => {
        setActiveNotification(payload);
      });
      if (cancelled) {
        unsubscribe?.();
        return;
      }
      unsubscribeRef.current = unsubscribe ?? null;
    };
    setupFirebase();
    return () => {
      cancelled = true;
      unsubscribeRef.current?.();
      unsubscribeRef.current = null;
    };
  }, [dispatch, user?.id]);

  useEffect(() => {
    if (!activeNotification) return;

    const timer = setTimeout(() => {
      setActiveNotification(null);
    }, 6000);

    return () => clearTimeout(timer);
  }, [activeNotification]);

  if (!activeNotification) return null;

  const title = activeNotification?.notification?.title;
  const body = activeNotification?.notification?.body;
  const rawImage = activeNotification?.notification?.image;
  const imageUrl = rawImage ? rawImage.replace(/%22|"/g, '') : undefined;

  return (
    <NotificationPopup
      title={title}
      body={body}
      imageUrl={imageUrl}
      onClose={() => setActiveNotification(null)}
      handleClickNotification={() => { router.push('/account?tab=notification'); }}
    />
  );
}