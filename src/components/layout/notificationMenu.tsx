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

export default function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const notificationList = useSelector((state: RootState) => state.notification.notificationList);
  const unreadCount = useSelector((state: RootState) => state.notification.unreadCount);
  const isLoading = useSelector((state: RootState) => state.notification.loading);
  const userId = useSelector((state: RootState) => state.auth.user?.id);

  useEffect(() => {
    if (!userId) return;
    dispatch(fetchNotificationCountAsync());
  }, [dispatch, userId]);

  const displayNotifications = useMemo(() => {
    return notificationList.slice(0, 10);
  }, [notificationList]);

  const trigger = (
    <button className="relative w-8 h-8 md:w-10 md:h-10 cursor-pointer outline-none select-none flex items-center justify-center shrink-0 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] transition-all duration-200 shadow-sm">
      <Image
        src={appImages.iconBell}
        alt="icon-bell"
        width={16}
        height={16}
        className="object-contain"
      />
      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">
          {unreadCount}
        </span>
      )}
    </button>
  );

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

  if (isMobile) {
    return (
      <MobileNotificationContent
        trigger={trigger}
        open={open}
        setOpen={setOpen}
        displayNotifications={displayNotifications}
        isLoading={isLoading}
        handleDetail={handleDetail}
      />
    );
  }

  return (
    <DesktopNotificationContent
      trigger={trigger}
      open={open}
      setOpen={setOpen}
      displayNotifications={displayNotifications}
      handleDetail={handleDetail}
    />
  );
}
