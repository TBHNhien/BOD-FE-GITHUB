"use client";
import React, { useEffect, useState, useRef } from 'react';
import { NotificationItems } from '../type';
import { ArrowLeft, Clock, Calendar, Bell, Tag } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';
import { Loader } from '@/components/loading/loading';
import { useIsMobile } from '@/hook/useIsMobile';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store/store';
import { markAsReadNoti } from '@/redux/store/slices/notification/notificationSlice.reducer';
import { markAsRead as markAsReadNotification } from '../service/notification.service';
import { fetchNotificationCountAsync } from '@/redux/store/slices/notification/notification.action';
import { formatTimeAgo, getImageUrl } from '@/lib/helper';
import Link from 'next/link';
import { getNotificationLink } from '../helper/notification';

const NotificationDetail = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const dispatch = useDispatch<AppDispatch>();
  const notificationList = useSelector((state: RootState) => state.notification.notificationList);
  const [notification, setNotification] = useState<NotificationItems | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();
  let hasDeepLink: boolean 

  useEffect(() => {
    setIsLoading(true);
    const found = notificationList.find((item) => item.id === Number(id));
    if (found) {
      if (!found.read) {
        markAsReadNotification(found.id)
          .then((res) => {
            if (res && res.success) {
              dispatch(markAsReadNoti({ id: found.id }));
              dispatch(fetchNotificationCountAsync());
            }
          })
          .catch((error) => {
            console.error("Failed to mark as read", error);
          });
      }
      setNotification(found);
    } else {
      setNotification(null);
    }
    setIsLoading(false);
  }, [id, notificationList, dispatch]);
  
  hasDeepLink = notification?.payload.type !==undefined && notification?.payload.type !== "" ? true : false
  if(isLoading) return <Loader/>;

  return (
    <div className="container-page min-h-[50vh] md:min-h-[80vh] w-full py-8 px-4 md:px-8 font-sans">
      <div className="mx-auto">
        <button
          onClick={() => router.push('/account?tab=notification')}
          className="flex items-center gap-2 text-sm font-semibold text-[#0A0A0A] hover:text-[#EB5E25] transition-colors duration-200 mb-6 group"
        >
          <ArrowLeft size={18} className="transform group-hover:-translate-x-1 transition-transform duration-200" />
          <span>Quay lại danh sách</span>
        </button>

        {isLoading ? (
          <Loader/>
        ) : notification ? (
          <div className="bg-white rounded-lg border border-[#E5E5E5] p-6 md:p-8 shadow-sm flex flex-col gap-6">
            <div className="flex items-start md:items-center gap-4">
              <div className="relative shrink-0">
                <img
                  src={notification.imageUrl ?  getImageUrl(notification?.imageUrl) : appImages.logoMebiFarm.src} 
                  width={isMobile? 60 : 120}
                  height={isMobile? 60 : 120}
                  alt="notification"
                  className="rounded-xl "
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = appImages.logoMebiFarm.src;
                  }}
                />
              </div>
              <div className="flex-1">
                <h1 className="text-xl md:text-2xl font-bold text-[#0A0A0A] ">
                  {notification.title}
                </h1>
                {notification.body && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF8F5] text-[#EB5E25] border border-[#FDDDC9]">
                    <Tag size={12} />
                    {notification.body}
                  </span>
                )}
                
                <div className="flex flex-wrap gap-2 items-center mt-2 text-sm text-[#737373]">
                  <div className="flex gap-2 items-center">
                    <Clock size={14} className="text-[#EB5E25]" />
                    <span>
                      {notification.sendTime ? formatTimeAgo(notification.sendTime): formatTimeAgo(notification.createdTime)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <hr className="border-[#E5E5E5]" />
            {
              hasDeepLink &&(
                <Link href={
                  getNotificationLink(notification.payload.type, notification.payload.code)
                } className="w-full md:max-w-[200px] self-end text-center px-2 py-3 bg-[#EB5E25] text-white font-semibold rounded-[8px] text-sm transition-colors duration-200">Xem chi tiết khuyến mãi</Link>
              )
            }
            <div className="text-[#737373] ">
              <div
                dangerouslySetInnerHTML={{ __html: notification.payload.detailedContent || ""}}
              />
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-[#E5E5E5] py-16 px-4 text-center shadow-sm">
            <div className="w-16 h-16 rounded-full bg-[#FFF8F5] border border-[#FDDDC9] flex items-center justify-center text-[#EB5E25] mx-auto mb-4 shadow-sm">
              <Bell size={28} />
            </div>
            <h3 className="text-lg font-bold text-[#0A0A0A]">Không tìm thấy thông báo</h3>
            <p className="text-sm text-[#737373] mt-1">Thông báo này có thể đã bị xóa hoặc không tồn tại.</p>
            <button
              onClick={() => router.push('/notification')}
              className="mt-6 px-6 py-3 bg-[#EB5E25] text-white font-semibold rounded-xl text-sm transition-colors duration-200"
            >
              Quay lại danh sách
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationDetail;