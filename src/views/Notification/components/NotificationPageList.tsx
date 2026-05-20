"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Bell, Clock } from 'lucide-react';
import { useIsMobile } from '@/hook/useIsMobile';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { motion, AnimatePresence } from "framer-motion";
import { NotificationItems } from '../type';
import { useRouter } from 'next/navigation';


export const INITIAL_NOTIFICATIONS: NotificationItems[] = [
  {
    id: 1,
    userId: "USR_001",
    title: "Đơn hàng đang được giao",
    subTitle: "Đơn hàng #MBF-0001",
    body: "Đơn hàng #MBF-0001 đã được bàn giao cho đơn vị vận chuyển và dự kiến sẽ giao đến bạn hôm nay.",
    imageUrl: "/images/notifications/delivery.png",
    createdTime: "2026-05-20T08:30:00Z",
    sendTime: "5 phút trước",
    read: false,
    status: "DELIVERING",
    payload: JSON.stringify({
      orderId: "MBF-0001",
      type: "ORDER",
    }),
  },
  {
    id: 2,
    userId: "USR_001",
    title: "Tặng bạn mã giảm giá",
    subTitle: "Ưu đãi dành riêng cho bạn",
    body: "Mebi Farm tặng bạn mã giảm giá 50K cho đơn hàng từ 300K. Sử dụng ngay hôm nay!",
    imageUrl: "/images/notifications/voucher.png",
    createdTime: "2026-05-20T06:00:00Z",
    sendTime: "2 giờ trước",
    read: false,
    status: "PROMOTION",
    payload: JSON.stringify({
      voucherCode: "MEBI50K",
      type: "VOUCHER",
    }),
  },
  {
    id: 3,
    userId: "USR_001",
    title: "Đơn hàng thành công",
    subTitle: "Đơn hàng #MBF-0002",
    body: "Đơn hàng #MBF-0002 đã giao thành công. Cảm ơn bạn đã mua sắm tại Mebi Farm.",
    imageUrl: "/images/notifications/success.png",
    createdTime: "2026-05-19T08:00:00Z",
    sendTime: "1 ngày trước",
    read: true,
    status: "COMPLETED",
    deeplink: "/product/hop-30-trung-ga-pinky",
    payload: JSON.stringify({
      orderId: "MBF-0002",
      type: "ORDER",
    }),
  },
  {
    id: 4,
    userId: "USR_001",
    title: "Sản phẩm mới",
    subTitle: "Rau cải ngọt hữu cơ",
    body: "Sản phẩm Rau cải ngọt hữu cơ đã có mặt trên Mebi Farm. Mua ngay hôm nay!",
    imageUrl: "/images/notifications/product.png",
    createdTime: "2026-05-18T10:00:00Z",
    sendTime: "2 ngày trước",
    read: true,
    status: "NEW_PRODUCT",
    deeplink: "/product/hop-30-trung-ga-pinky",
    payload: JSON.stringify({
      productId: "PRD_001",
      type: "PRODUCT",
    }),
  },
  {
    id: 5,
    userId: "USR_001",
    title: "Flash Sale cuối tuần",
    subTitle: "Giảm đến 30%",
    body: "Hàng loạt sản phẩm hữu cơ đang giảm giá sốc trong cuối tuần này.",
    imageUrl: "/images/notifications/sale.png",
    createdTime: "2026-05-18T12:30:00Z",
    sendTime: "2 ngày trước",
    read: true,
    status: "FLASH_SALE",
    deeplink: "/product/hop-30-trung-ga-pinky",
    payload: JSON.stringify({
      campaignId: "SALE_WEEKEND",
      type: "PROMOTION",
    }),
  },
  {
    id: 6,
    userId: "USR_001",
    title: "Thanh toán thành công",
    subTitle: "Đơn hàng #MBF-0003",
    body: "Thanh toán cho đơn hàng #MBF-0003 đã được xác nhận.",
    imageUrl: "/images/notifications/payment.png",
    createdTime: "2026-05-17T09:20:00Z",
    sendTime: "3 ngày trước",
    read: true,
    status: "PAID",
    payload: JSON.stringify({
      orderId: "MBF-0003",
      type: "PAYMENT",
    }),
  },
  {
    id: 7,
    userId: "USR_001",
    title: "Đơn hàng bị hủy",
    subTitle: "Đơn hàng #MBF-0004",
    body: "Đơn hàng #MBF-0004 đã bị hủy theo yêu cầu của bạn.",
    imageUrl: "/images/notifications/cancel.png",
    createdTime: "2026-05-16T15:45:00Z",
    sendTime: "4 ngày trước",
    read: true,
    status: "CANCELLED",
    payload: JSON.stringify({
      orderId: "MBF-0004",
      type: "ORDER",
    }),
  },
  {
    id: 8,
    userId: "USR_001",
    title: "Điểm thưởng mới",
    subTitle: "Bạn vừa nhận thêm điểm",
    body: "Bạn vừa nhận được 120 điểm thưởng từ đơn hàng gần nhất.",
    imageUrl: "/images/notifications/reward.png",
    createdTime: "2026-05-16T18:00:00Z",
    sendTime: "4 ngày trước",
    read: false,
    status: "REWARD",
    payload: JSON.stringify({
      points: 120,
      type: "POINT",
    }),
  },
  {
    id: 9,
    userId: "USR_001",
    title: "Nhắc nhở thanh toán",
    subTitle: "Đơn hàng #MBF-0005",
    body: "Đơn hàng của bạn chưa được thanh toán. Vui lòng hoàn tất trước 23:59 hôm nay.",
    imageUrl: "/images/notifications/reminder.png",
    createdTime: "2026-05-15T08:00:00Z",
    sendTime: "5 ngày trước",
    read: false,
    status: "PENDING_PAYMENT",
    payload: JSON.stringify({
      orderId: "MBF-0005",
      type: "PAYMENT",
    }),
  },
  {
    id: 10,
    userId: "USR_001",
    title: "Đánh giá sản phẩm",
    subTitle: "Hãy chia sẻ trải nghiệm",
    body: "Hãy để lại đánh giá cho sản phẩm bạn đã mua để nhận thêm điểm thưởng.",
    imageUrl: "/images/notifications/review.png",
    createdTime: "2026-05-14T13:10:00Z",
    sendTime: "6 ngày trước",
    read: true,
    status: "REVIEW",
    payload: JSON.stringify({
      productId: "PRD_002",
      type: "REVIEW",
    }),
  },
  {
    id: 11,
    userId: "USR_001",
    title: "Đơn hàng đã xác nhận",
    subTitle: "Đơn hàng #MBF-0006",
    body: "Đơn hàng của bạn đã được xác nhận và đang chuẩn bị đóng gói.",
    imageUrl: "/images/notifications/confirm.png",
    createdTime: "2026-05-14T09:00:00Z",
    sendTime: "1 tuần trước",
    read: true,
    status: "CONFIRMED",
  },
  {
    id: 12,
    userId: "USR_001",
    title: "Khuyến mãi thành viên",
    subTitle: "Ưu đãi VIP",
    body: "Bạn được giảm thêm 10% cho tất cả sản phẩm hữu cơ hôm nay.",
    imageUrl: "/images/notifications/member.png",
    createdTime: "2026-05-13T10:30:00Z",
    sendTime: "1 tuần trước",
    read: false,
    status: "PROMOTION",
  },
  {
    id: 13,
    userId: "USR_001",
    title: "Giao hàng thất bại",
    subTitle: "Đơn hàng #MBF-0007",
    body: "Đơn hàng chưa thể giao do không liên hệ được với bạn.",
    imageUrl: "/images/notifications/failed.png",
    createdTime: "2026-05-12T15:00:00Z",
    sendTime: "1 tuần trước",
    read: true,
    status: "FAILED_DELIVERY",
  },
  {
    id: 14,
    userId: "USR_001",
    title: "Tích điểm thành công",
    subTitle: "Điểm thưởng mới",
    body: "Bạn vừa nhận thêm 50 điểm thưởng từ hoạt động mua sắm.",
    imageUrl: "/images/notifications/point.png",
    createdTime: "2026-05-12T18:20:00Z",
    sendTime: "1 tuần trước",
    read: false,
    status: "POINT",
  },
  {
    id: 15,
    userId: "USR_001",
    title: "Sản phẩm yêu thích giảm giá",
    subTitle: "Trứng gà sạch",
    body: "Sản phẩm bạn quan tâm hiện đang giảm giá 15%.",
    imageUrl: "/images/notifications/favorite.png",
    createdTime: "2026-05-11T08:10:00Z",
    sendTime: "2 tuần trước",
    read: true,
    status: "DISCOUNT",
  },
  {
    id: 16,
    userId: "USR_001",
    title: "Đơn hàng đang chuẩn bị",
    subTitle: "Đơn hàng #MBF-0008",
    body: "Shop đang chuẩn bị hàng cho đơn của bạn.",
    imageUrl: "/images/notifications/preparing.png",
    createdTime: "2026-05-10T14:00:00Z",
    sendTime: "2 tuần trước",
    read: false,
    status: "PREPARING",
  },
  {
    id: 17,
    userId: "USR_001",
    title: "Voucher sắp hết hạn",
    subTitle: "MEBI50K",
    body: "Voucher giảm 50K của bạn sẽ hết hạn trong hôm nay.",
    imageUrl: "/images/notifications/voucher-expire.png",
    createdTime: "2026-05-10T09:30:00Z",
    sendTime: "2 tuần trước",
    read: false,
    status: "VOUCHER",
  },
  {
    id: 18,
    userId: "USR_001",
    title: "Cập nhật chính sách",
    subTitle: "Điều khoản mới",
    body: "Mebi Farm vừa cập nhật chính sách vận chuyển và đổi trả.",
    imageUrl: "/images/notifications/policy.png",
    createdTime: "2026-05-09T11:45:00Z",
    sendTime: "2 tuần trước",
    read: true,
    status: "SYSTEM",
  },
  {
    id: 19,
    userId: "USR_001",
    title: "Chào mừng bạn trở lại",
    subTitle: "Ưu đãi quay lại",
    body: "Nhận ngay mã giảm giá 20K cho lần mua tiếp theo.",
    imageUrl: "/images/notifications/welcome.png",
    createdTime: "2026-05-08T07:50:00Z",
    sendTime: "2 tuần trước",
    read: false,
    status: "WELCOME",
  },
  {
    id: 20,
    userId: "USR_001",
    title: "Đơn hàng hoàn tất",
    subTitle: "Đơn hàng #MBF-0009",
    body: "Đơn hàng của bạn đã hoàn tất. Cảm ơn đã đồng hành cùng Mebi Farm.",
    imageUrl: "/images/notifications/done.png",
    createdTime: "2026-05-07T19:15:00Z",
    sendTime: "2 tuần trước",
    read: true,
    status: "DONE",
  },
];

const NotificationList = () => {
  const [activeTab, setActiveTab] = useState<"all" | "read" | "unread">("all");
  const [pageByTab, setPageByTab] = useState({
    all: 1,
    read: 1,
    unread: 1,
  });
  const [notifications, setNotifications] = useState<NotificationItems[]>(INITIAL_NOTIFICATIONS);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);
  const [page, setPage] = useState(1);
  const router = useRouter();
  const PAGE_SIZE = 10

  const currentPage = pageByTab[activeTab];
  const isMobile = useIsMobile();

  const tabs = [
    { key: "all", label: "Tất cả" },
    { key: "read", label: "Đã đọc" },
    { key: "unread", label: "Chưa đọc" },
  ] as const;

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
    if (activeTab === "all") return true;
    if (activeTab === "read") return n.read;
    return !n.read;
  });
  }, [notifications, activeTab]);
  
  const visibleNotifications = useMemo(() => {
    return filteredNotifications.slice(0, currentPage * PAGE_SIZE);
  }, [filteredNotifications, currentPage]);

  const hasMore = visibleNotifications.length < filteredNotifications.length;

  const markAsRead = (id: number) => {
    const mockItem = INITIAL_NOTIFICATIONS.find((n) => n.id === id);
    if (mockItem) {
      mockItem.read = true;
    }
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleChangeTab = (tabKey: "all" | "read" | "unread") => {
    setActiveTab(tabKey);
  };

  const handleDetail = (item: NotificationItems) => {
    markAsRead(item.id);
    if (item.deeplink) {
      router.push(item.deeplink);
    } else {
      router.push(`/notification/${item.id}`);
    }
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

  return (
    <div className='min-h-[70vh] w-full mx-auto py-6 '>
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
                      <p className="text-sm text-[#0A0A0A] leading-snug">{item.body}</p>
                    </div>
                    <div className='flex gap-2 items-center mt-1'>
                      <Clock
                        size={13}
                        className='text-[#EB5E25]'
                      />
                      <span className={`text-xs font-semibold  block ${!item.read ? "text-[#EB5E25]" : "text-gray-500"}`}>
                        {item.sendTime}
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