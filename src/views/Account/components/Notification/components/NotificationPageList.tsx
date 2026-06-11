"use client";

import React, { use, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Bell, Clock, CheckCheck, MoreVertical } from 'lucide-react';
import { useIsMobile } from '@/hook/useIsMobile';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { motion, AnimatePresence } from "framer-motion";
import { NotificationItems } from '../type';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { markAsReadNoti, markAllAsReadNoti, setLoading } from '@/redux/store/slices/notification/notificationSlice.reducer';
import { fetchNotificationCountAsync, fetchNotificationsAsync, markAllAsReadAsync } from '@/redux/store/slices/notification/notification.action';
import { markAsRead as markAsReadNotification } from '../service/notification.service';
import { Loader } from '@/components/loading/loading';
import { formatTimeAgo, getImageUrl } from '@/lib/helper';
import { getNotificationLink } from '../helper/notification';
import BackToTop from '@/components/common/BackToTop';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
const NotificationSkeleton = () => {
  return (
    <div className="flex items-start gap-3 px-4 py-3 border-b border-[#E5E5E5] animate-pulse">
      <div className="relative shrink-0">
        <div className="w-[50px] h-[50px] bg-gray-200 rounded-lg" />
      </div>
      <div className="flex-1 min-w-0 self-center">
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
        <div className="h-3 bg-gray-200 rounded w-3/4 mb-1" />
        <div className="flex gap-2 items-center mt-2">
          <div className="w-3.5 h-3.5 bg-gray-200 rounded-full" />
          <div className="h-3 bg-gray-200 rounded w-16" />
        </div>
      </div>
    </div>
  );
};

const NotificationList = () => {
  const [activeTab, setActiveTab] = useState<"all" | "read" | "unread">("all");
  const [pageByTab, setPageByTab] = useState({
    all: 1,
    read: 1,
    unread: 1,
  });
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [isInitialMount, setIsInitialMount] = useState(true);
  const router = useRouter();
  const PAGE_SIZE = 10;
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth.user);
  const { notificationList, loading, initialized, hasMore, refreshKey } = useSelector((state: RootState) => state.notification);

  const currentPage = pageByTab[activeTab];

  useEffect(() => {
    if (auth?.id) {
      dispatch(fetchNotificationCountAsync());
    }
  }, [auth?.id, dispatch]);

    const getNotificationParams = (
    tab: "all" | "read" | "unread",
    page = 1
  ) => {
    const params: any = {
      page,
      page_size: PAGE_SIZE,
    };

    if (tab === "read") {
      params.read = true;
    } else if (tab === "unread") {
      params.read = false;
    }
    console.log("params", params);

    return params;
  };
  
  useEffect(() => {
    if (!auth?.id) return;
    if (refreshKey === 0) return;

    setPageByTab((prev) => ({
      ...prev,
      [activeTab]: 1,
    }));

    dispatch(fetchNotificationsAsync(getNotificationParams(activeTab, 1)))
      .unwrap()
      .finally(() => {
        setIsInitialMount(false);
      });
  }, [refreshKey]);

  useEffect(() => {
    if (!auth?.id) return;

    const params = getNotificationParams(activeTab, currentPage);

    if (currentPage > 1) {
      setIsLoadingMore(true);
    }
    dispatch(fetchNotificationsAsync(params))
      .unwrap()
      .finally(() => {
        setIsLoadingMore(false);
        setIsInitialMount(false);
      });
  }, [auth?.id, activeTab, currentPage, dispatch]);

  const tabs = [
    { key: "all", label: "Tất cả" },
    { key: "read", label: "Đã đọc" },
    { key: "unread", label: "Chưa đọc" },
  ] as const;

  const unreadCount = useSelector((state: RootState) => state.notification.unreadCount);

  const visibleNotifications = notificationList;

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

  const handleMarkAllAsRead = () => {
    dispatch(markAllAsReadAsync())
      .unwrap()
      .then(() => {
        dispatch(fetchNotificationsAsync({
          page: currentPage,
          page_size: PAGE_SIZE,
          read: activeTab === "read" ? true : activeTab === "unread" ? false : undefined,
        }));
      })
      .catch((error) => {
        console.error("Failed to mark all as read", error);
      });
  };

  const handleChangeTab = (tabKey: "all" | "read" | "unread") => {
    if (tabKey === activeTab) return;
    dispatch(setLoading());
    setIsInitialMount(true);
    setActiveTab(tabKey);
    setPageByTab((prev) => ({
      ...prev,
      [tabKey]: 1,
    }));
  };

  const handleDetail = (item: NotificationItems) => {
    if (!item.read) {
      markAsRead(item.id);
    }
    setTimeout(() => {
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
    }, 300);
  };
    
  useEffect(() => {
    const currentRef = loadMoreRef.current;
    if (!currentRef || !hasMore || isLoadingMore || loading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isLoadingMore && !loading && hasMore) {
          setPageByTab((prev) => ({
            ...prev,
            [activeTab]: prev[activeTab] + 1,
          }));
        }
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
  }, [activeTab, hasMore, isLoadingMore, loading]);
  return (
    <div className='min-h-[50vh] w-full mx-auto pt-6 relative'>
      <div className="border-b flex gap-2 md:gap-4 justify-center relative z-1">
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
              <span className="absolute top-[-2px] right-[-2px] min-w-[16px] h-4 rounded-full bg-[#EB5E25] text-white text-[9px] font-bold flex items-center justify-center px-1 leading-none">
                {unreadCount >= 9 ? "9+" : unreadCount}
              </span>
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

        <button
          onClick={handleMarkAllAsRead}
          disabled={unreadCount === 0}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 items-center gap-1.5 text-xs md:text-sm transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          title="Đánh dấu tất cả là đã đọc"
        >
          <CheckCheck size={18} className={`${unreadCount === 0 ? 'text-[#737373]' : 'text-[#EB5E25]'}`} />
          <span className={`${unreadCount === 0 ? 'text-[#737373]' : 'text-[#0A0A0A]'}`}>Đọc tất cả</span>
        </button>

        <div className="md:hidden absolute right-1.5 top-1/2 -translate-y-1/2 z-10">
          <Popover>
            <PopoverTrigger asChild>
              <button
                className="w-5 h-5 flex items-center justify-center rounded-full text-[#0A0A0A] transition-colors hover:bg-gray-100 cursor-pointer"
                title="Tùy chọn"
              >
                <MoreVertical size={16} />
              </button>
            </PopoverTrigger>

            <PopoverContent
              align="end"
              side="bottom"
              sideOffset={6}
              className="w-44 p-0 bg-white border border-[#E5E5E5] rounded-md shadow-lg z-50"
            >
              <button
                onClick={() => {
                  if (unreadCount > 0) {
                    handleMarkAllAsRead();
                  }
                }}
                disabled={unreadCount === 0}
                className="w-full text-left px-4 py-2 text-xs font-semibold text-[#0A0A0A] disabled:text-[#737373] hover:bg-gray-50 hover:text-[#EB5E25] disabled:hover:bg-transparent disabled:hover:text-[#737373] disabled:opacity-50 transition-colors flex items-center gap-2 disabled:cursor-not-allowed"
              >
                <CheckCheck
                  size={16}
                  className={unreadCount === 0 ? "text-[#737373]" : "text-[#EB5E25]"}
                />
                <span>Đọc tất cả</span>
              </button>
            </PopoverContent>
          </Popover>
        </div>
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
        <div className=" w-full max-w-[980px] mx-auto relative min-h-[300px]">
          <div className="flex flex-col">
            {!initialized || (loading && !isLoadingMore) || (isInitialMount && visibleNotifications.length === 0) ? (
              <div className="flex items-center justify-center min-h-[300px]">
                <Loader />
              </div>
            ) : visibleNotifications.length > 0 ? (
              <>
                <AnimatePresence initial={false}>
                  {visibleNotifications.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div
                        onClick={() => handleDetail(item)}
                        className={`flex items-start max-h-[90px] gap-3 px-4 py-3 transition-all duration-200 cursor-pointer relative hover:bg-[#FFF8F5] border-b border-[#E5E5E5]`}
                      >
                        <div className="relative shrink-0">
                          <div className="relative h-[50px] rounded-lg overflow-hidden">
                            <img
                              src={item?.imageUrl ? getImageUrl(item?.imageUrl) : appImages.logoMebiFarm.src}
                              width={50}
                              height={50}
                              alt='notification'
                              className="rounded-lg object-cover"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = appImages.logoMebiFarm.src;
                              }}
                            />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0 self-center">
                          <div>
                            <p className={`text-base leading-snug line-clamp-1 md:line-clamp-none ${item.read ? 'text-[#737373]' : 'text-[#0A0A0A]'}`}>{item.title ? <strong className="font-bold mr-1">{item.title}</strong> : null}</p>
                            <p className={`text-sm leading-snug line-clamp-1 md:line-clamp-none ${item.read ? 'text-[#737373]' : 'text-[#0A0A0A]'}`}>{item.description}</p>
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
                    </motion.div>
                  ))}
                </AnimatePresence>
                <AnimatePresence>
                  {isLoadingMore && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden flex flex-col"
                    >
                      {[1, 2, 3].map((i) => (
                        <NotificationSkeleton key={`skeleton-${i}`} />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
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
      <div ref={loadMoreRef} className="h-4" />
      <BackToTop />
    </div>
  )
}

export default NotificationList