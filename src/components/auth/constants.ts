import { appImages } from "@/constants/appInfo";
import { MenuSection } from "./type";

export const DEFAULT_ACCOUNT_NAME = "User";

export const ACCOUNT_SECTIONS: MenuSection[] = [
    {
        title: "Tài khoản",
        items: [
            {
                label: "Thông tin cá nhân",
                href: "/account?tab=information",
                icon: appImages.CircleUser,
                tabKey: "information",
            },
            {
                label: "Địa chỉ nhận hàng",
                href: "/account?tab=address",
                icon: appImages.iconMapPin,
                tabKey: "address",
            },
            {
                label: "Đơn hàng của tôi",
                href: "/account?tab=orders",
                icon: appImages.ShoppingCart,
                tabKey: "orders",
            },
            {
                label: "Quản lý thanh toán",
                href: "/account?tab=payment",
                icon: appImages.CreditCard,
                tabKey: "payment",
            },
            {
                label: "Đăng ký định kỳ",
                href: "/account?tab=subscription",
                icon: appImages.Repeat,
                tabKey: "subscription",
            },
            {
                label: "Quy chế xếp hạng",
                href: "/account?tab=ranking",
                icon: appImages.Crown,
                tabKey: "ranking",
            },
            {
                label: "Lịch sử điểm thưởng",
                href: "/account?tab=points",
                icon: appImages.History,
                tabKey: "points",
            },
            {
                label: "Voucher",
                href: "/account?tab=voucher",
                icon: appImages.TicketPercent,
                tabKey: "voucher",
            },
        ],
    },
    {
        title: "Thông tin chung",
        items: [
            {
                label: "Câu hỏi thường gặp",
                href: "/account?tab=faq",
                icon: appImages.CircleHelp,
                tabKey: "faq",
            },
            {
                label: "Thông báo",
                href: "/account?tab=notification",
                icon: appImages.Bell,
                tabKey: "notification",
            },
        ],
    },
];