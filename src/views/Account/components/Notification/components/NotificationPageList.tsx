"use client";

import React, { use, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Bell, Clock } from 'lucide-react';
import { useIsMobile } from '@/hook/useIsMobile';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { motion, AnimatePresence } from "framer-motion";
import { NotificationItems } from '../type';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { markAsReadNoti } from '@/redux/store/slices/notification/notificationSlice.reducer';
import { fetchNotificationCountAsync, fetchNotificationsAsync } from '@/redux/store/slices/notification/notification.action';
import { markAsRead as markAsReadNotification } from '../service/notification.service';
import { Loader } from '@/components/loading/loading';
import { formatTimeAgo } from '@/lib/helper';

const NotificationList = () => {
  const [activeTab, setActiveTab] = useState<"all" | "read" | "unread">("all");
  const [pageByTab, setPageByTab] = useState({
    all: 1,
    read: 1,
    unread: 1,
  });
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [page, setPage] = useState(1);
  const router = useRouter();
  const PAGE_SIZE = 10
  const dispatch = useDispatch<AppDispatch>()
  const auth = useSelector((state: RootState) => state.auth.user);
  const { notificationList, loading, initialized } = useSelector((state: RootState) => state.notification);

  useEffect(() => {
    if (auth?.id && !initialized && !loading) {
      dispatch(fetchNotificationsAsync({ user_id: auth.id, page: 1, pageSize: 10 }));
    }
  }, [auth?.id, initialized, loading, dispatch]);

  const currentPage = pageByTab[activeTab];

  const tabs = [
    { key: "all", label: "Tất cả" },
    { key: "read", label: "Đã đọc" },
    { key: "unread", label: "Chưa đọc" },
  ] as const;

  const unreadCount = useSelector((state: RootState) => state.notification.unreadCount);

  const filteredNotifications = useMemo(() => {
    return notificationList.filter((n) => {
    if (activeTab === "all") return true;
    if (activeTab === "read") return n.read;
    return !n.read;
  });
  }, [notificationList, activeTab]);
  
  const visibleNotifications = useMemo(() => {
    return filteredNotifications.slice(0, currentPage * PAGE_SIZE);
  }, [filteredNotifications, currentPage]);

  const hasMore = visibleNotifications.length < filteredNotifications.length;

  const markAsRead = (id: number) => {
    markAsReadNotification(id)
      .then((res) => {
        if (res && res.success) {
          dispatch(markAsReadNoti({ id }));
          dispatch(fetchNotificationCountAsync(Number(auth?.id)));
        }
      })
      .catch((error) => {
        console.error("Failed to mark as read", error);
      });
  };

  const handleChangeTab = (tabKey: "all" | "read" | "unread") => {
    setActiveTab(tabKey);
  };

  const handleDetail = (item: NotificationItems) => {
    if (!item.read) {
      markAsRead(item.id);
    }
    setIsNavigating(true);
    setTimeout(() => {
      if (item.deeplink) {
        router.push(item.deeplink);
      } else {
        router.push(`/account?tab=notification&id=${item.id}`);
      }
    }, 300);
  };
    
  useEffect(() => {
    const currentRef = loadMoreRef.current;
    if (!currentRef || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || loadingRef.current || !hasMore) return;

        loadingRef.current = true;
        setIsLoadingMore(true);

        setTimeout(() => {
          setPageByTab((prev) => ({
            ...prev,
            [activeTab]: prev[activeTab] + 1,
          }));

          loadingRef.current = false;
          setIsLoadingMore(false);
        }, 500);
      },
      {
        root: null,
        rootMargin: "120px",
        threshold: 0.1,
      }
    );

    observer.observe(currentRef);

    return () => {
      observer.disconnect();
    };
  }, [activeTab, hasMore]);
  
  if (!initialized || loading) {
    return <Loader />;
  }
  return (
    <div className='min-h-[50vh] w-full mx-auto py-6 relative'>
      {isNavigating && (
        <div className="absolute inset-4 z-10 rounded-[8px] bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
          <Loader />
        </div>
      )}
      <div className="border-b  flex gap-4 justify-center z-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => handleChangeTab(tab.key)}
            className={`relative px-4 py-2 text-base font-semibold hover:bg-gray-50 transition-colors duration-200 ${
              activeTab === tab.key ? "text-[#EB5E25]" : "text-[#0A0A0A]"
            }`}
          >
            {tab.label}

            {(tab.key === "all" || tab.key === "unread") && unreadCount > 0 && (
              <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-[#EB5E25]" />
            )}

            {activeTab === tab.key && (
              <motion.div
                layoutId="notification-tab-underline"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#EB5E25]"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="flex flex-col gap-1"
        >
        <div className="pb-6 w-full max-w-[980px] mx-auto">
          <div className="flex flex-col">
            {visibleNotifications.length > 0 ? (
              visibleNotifications.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleDetail(item)}
                  className={`flex items-start gap-3 px-4 py-3 transition-all duration-200 cursor-pointer relative hover:bg-[#FFF8F5] border-b border-[#E5E5E5]`}>
                  <div className="relative shrink-0">
                    <div className="relative">
                      <Image
                        src={appImages.logoMebiFarm}
                        width={50}
                        height={50}
                        alt='notification'
                        className="rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 self-center">
                    <div>
                      <p className="text-base text-[#0A0A0A] leading-snug">{item.title ? <strong className="font-bold mr-1">{item.title}</strong> : null}</p>
                      <p className="text-sm text-[#0A0A0A] leading-snug">{item.description}</p>
                    </div>
                    <div className='flex gap-2 items-center mt-1'>
                      <Clock
                        size={13}
                        className='text-[#EB5E25]'
                      />
                      <span className={`text-xs font-semibold  block ${!item.read ? "text-[#EB5E25]" : "text-gray-500"}`}>
                        {item.sendTime ? formatTimeAgo(item.sendTime): formatTimeAgo(item.createdTime)}
                      </span>
                    </div>
                  </div>

                  {!item.read && (
                    <div className="w-2 h-2 rounded-full bg-[#EB5E25] shrink-0 shadow-sm" />
                  )}
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-[#FFF8F5] border border-[#FDDDC9] flex items-center justify-center text-[#EB5E25] mb-4 shadow-sm">
                  <Bell size={28} />
                </div>
                <h4 className="text-base font-bold text-gray-900 font-nunito">
                  Bạn đã xem hết thông báo
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  Không có thông báo nào mới tại thời điểm này.
                </p>
              </div>
            )}
          </div>
          
        </div>
        </motion.div>
      </AnimatePresence>
      <div ref={loadMoreRef} className="h-8 flex items-center justify-center">
        {isLoadingMore && (
          <span className="text-sm font-semibold text-[#EB5E25]">
            Đang tải thêm...
          </span>
        )}
      </div>
      
    </div>
  )
}

export default NotificationList