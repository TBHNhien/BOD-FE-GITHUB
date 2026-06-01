"use client";

import {
  listenForegroundMessage,
  requestNotificationPermission,
} from "@/lib/firebase";
import { AppDispatch, RootState } from "@/redux/store/store";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function FirebaseProvider() {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    let cancelled = false;
    const setupFirebase = async () => {
      await requestNotificationPermission();
      if (cancelled) return;
      unsubscribeRef.current?.();
      const unsubscribe = await listenForegroundMessage(dispatch);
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

  return null;
}