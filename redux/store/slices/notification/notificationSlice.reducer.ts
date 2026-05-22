import { NotificationItems } from "@/views/Account/components/Notification/type";
import { createSlice } from "@reduxjs/toolkit";

interface NotificationState{
    notificationList: NotificationItems[];
    loading: boolean;
    error: any;
}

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

interface NotificationState{
    notificationList: NotificationItems[];
    loading: boolean;
    error: any;
}

const initialState: NotificationState ={
    notificationList: INITIAL_NOTIFICATIONS,
    loading: false,
    error: null,
}

export const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers: {
        setLoading: (state) => {
            state.loading = true;
            state.error = null;
        },
        setNotificationList: (state, action) => {
            state.notificationList = action.payload;
            state.loading = false;
            state.error = null;
        },
        markAsReadNoti: (state, action) => {
            const { id } = action.payload;
            const notification = state.notificationList.find((notification) => notification.id === id);
            if (notification) {
                notification.read = true;
            }
            state.loading = false;
            state.error = null;
        },
        markAllAsRead: (state) => {
            state.notificationList.forEach((n) => {
                n.read = true;
            });
            state.loading = false;
            state.error = null;
        },
        setError: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
})

export const {setLoading, setNotificationList, setError, markAsReadNoti, markAllAsRead} = notificationSlice.actions;
export default notificationSlice.reducer;
