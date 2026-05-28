"use client";

import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import { appImages } from "@/constants/appInfo";
import { useIsMobile } from "@/hook/useIsMobile";
import { NotificationItems } from "@/views/Account/components/Notification/type";
import { useRouter } from "next/navigation";
import { markAsRead as markAsReadNotification } from "@/views/Account/components/Notification/service/notification.service";
import { AppDispatch, RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from 'react-redux';
import { markAsReadNoti } from "@/redux/store/slices/notification/notificationSlice.reducer";
import { fetchNotificationCountAsync } from "@/redux/store/slices/notification/notification.action";
import { getNotificationLink } from "@/views/Account/components/Notification/helper/notification";
import MobileNotificationContent from "../notification/MobileNotificationContent";
import DesktopNotificationContent from "../notification/DesktopNotificationContent";
import TriggerNotification from "../notification/TriggerNotification";
import { openLogin } from "@/redux/store/slices/auth/authModal.reducer";

export default function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const notificationList = useSelector((state: RootState) => state.notification.notificationList);
  const unreadCount = useSelector((state: RootState) => state.notification.unreadCount);
  const isLoading = useSelector((state: RootState) => state.notification.loading);
  const userId = useSelector((state: RootState) => state.auth.user?.id);
  const auth = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (!userId) return;
    dispatch(fetchNotificationCountAsync());
  }, [dispatch, userId]);

  const displayNotifications = useMemo(() => {
    return notificationList.slice(0, 10);
  }, [notificationList]);

  const markAsRead = (id: number) => {
    markAsReadNotification(id)
      .then((res) => {
        if (res && res.success) {
          dispatch(markAsReadNoti({ id }));
          dispatch(fetchNotificationCountAsync());
        }
      })
      .catch((error) => {
        console.error("Failed to mark as read", error);
      });
  };

  const handleDetail = (item: NotificationItems) => {
    if (!item.read) {
      markAsRead(item.id);
    }
    setOpen(false);
    if (item.payload.detailedContent && item.payload.detailedContent != "") {
      router.push(`/account?tab=notification&id=${item.id}`);
    } else {
      if(item.payload.type === null || item.payload.type === "" || item.payload.type === undefined){
        router.push(`/account?tab=notification`);
      }
      else{
        const link = getNotificationLink(item.payload.type, item.payload.code);
        router.push(link);
      }
    }
  };

  const handleTriggerClick = () => {
    if(!auth?.id){
      dispatch(openLogin())
    }else{
      setOpen(!open)
    }
  }

  const handleOpenChange = (nextOpen: boolean) => {
    if (auth?.id) {
      setOpen(nextOpen);
    }
  };

  if (isMobile) {
    return (
      <MobileNotificationContent
        trigger={<TriggerNotification unreadCount={unreadCount} onClick={handleTriggerClick}/>}
        open={auth?.id ? open : false}
        setOpen={handleOpenChange}
        displayNotifications={displayNotifications}
        isLoading={isLoading}
        handleDetail={handleDetail}
      />
    );
  }

  return (
    <DesktopNotificationContent
      trigger={<TriggerNotification unreadCount={unreadCount} onClick={handleTriggerClick} />}
      open={auth?.id ? open : false}
      setOpen={handleOpenChange}
      displayNotifications={displayNotifications}
      handleDetail={handleDetail}
    />
  );
}
