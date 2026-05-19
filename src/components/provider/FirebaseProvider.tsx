"use client";
import {
    listenForegroundMessage,
    requestNotificationPermission,
} from "@/lib/firebase";
import { useEffect } from "react";

export default function FirebaseProvider() {
    useEffect(() => {
        requestNotificationPermission();
        listenForegroundMessage();
    }, []);

    return null;
}