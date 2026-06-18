"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

import { appImages } from "@/constants/appInfo";
import MobileUserMenuItem from "./MobileUserMenuItem";

interface Props {
  name: string;
  avatar: string;
  onCloseMenu: () => void;
  onOpenLogoutModal: () => void;
}

const sections = [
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
                label: "Cộng tác viên",
                href: "/account?tab=collaborator-overview",
                icon: appImages.User,
                tabKey: "collaborator",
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
            // {
            //     label: "Quản lý thanh toán",
            //     href: "/account?tab=payment",
            //     icon: appImages.CreditCard,
            //     tabKey: "payment",
            // },
            {
                label: "Đơn hàng định kỳ",
                href: "/account?tab=recurring-order",
                icon: appImages.Repeat,
                tabKey: "recurring-order",
            },
            // {
            //     label: "Đăng ký định kỳ",
            //     href: "/account?tab=subscription",
            //     icon: appImages.Repeat,
            //     tabKey: "subscription",
            // },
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
            // {
            //     label: "Câu hỏi thường gặp",
            //     href: "/account?tab=faq",
            //     icon: appImages.CircleHelp,
            //     tabKey: "faq",
            // },
            {
                label: "Thông báo",
                href: "/account?tab=notification",
                icon: appImages.Bell,
                tabKey: "notification",
            },
        ],
    },
];

export default function MobileUserMenuContent(props: Props) {
    const {
        name,
        avatar,
        onCloseMenu,
        onOpenLogoutModal,
    } = props;
    const searchParams = useSearchParams();
    const currentTab = searchParams.get("tab");

    const mappedSections = useMemo(() => {
        return sections.map((section) => ({
            ...section,
            items: section.items.map((item) => ({
                ...item,
                isActive: item.tabKey === currentTab,
            })),
        }));
    }, [currentTab]);

    return (
        <div className="flex h-full flex-col bg-white">
            <div className="relative border-b border-[#E5E5E5] px-5 pb-4 pt-5">
                <div className="flex items-center gap-3 pr-10">
                    <div className="h-10 w-10 overflow-hidden rounded-[10px]">
                        <Image
                            src={avatar || appImages.userDefault}
                            width={40}
                            height={40}
                            alt="avatar"
                            className="h-full w-full rounded-[10px] object-cover"
                        />
                    </div>

                    <span className="text-[20px] font-semibold leading-none text-[#18181B]">
                        {name}
                    </span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {mappedSections.map((section, index) => (
                    <div key={section.title} className="px-5">
                        <div className={index > 0 ? "border-t border-[#E5E5E5]" : ""}>
                            <div className="pb-3 pt-5">
                                <h3 className="text-[14px] font-semibold leading-5 text-[#71717A]">
                                    {section.title}
                                </h3>

                                <div className="mt-2 flex flex-col gap-1">
                                    {section.items.map((item) => (
                                        <MobileUserMenuItem
                                            key={`${section.title}-${item.label}`}
                                            {...item}
                                            onItemClick={onCloseMenu}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="px-5">
                    <div className="border-t border-[#E5E5E5] pb-5 pt-4">
                        <MobileUserMenuItem
                            icon={appImages.LogOut}
                            label="Đăng xuất"
                            danger
                            onClick={onOpenLogoutModal}
                            onItemClick={onCloseMenu}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}