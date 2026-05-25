"use client";
import {
    listenForegroundMessage,
    requestNotificationPermission,
} from "@/lib/firebase";
import { AppDispatch, RootState } from "@/redux/store/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function FirebaseProvider() {
    const dispatch = useDispatch<AppDispatch>();
    const user = useSelector((state: RootState) => state.auth.user);
    useEffect(() => {
        if (!user?.id) return;
        requestNotificationPermission();
        listenForegroundMessage(dispatch,Number(user?.id));
    }, [dispatch, user?.id]);

    return null;
}