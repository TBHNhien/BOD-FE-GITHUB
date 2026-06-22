"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { appImages } from "@/constants/appInfo";

interface Props {
  name: string;
  avatar: string;
  onOpenLogoutModal: () => void;
}

interface MenuItemProps {
  label: string;
  href?: string;
  onClick?: () => void;
  danger?: boolean;
  icon?: StaticImageData;
  isActive?: boolean;
}

const accountItems = [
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
  //   label: "Quản lý thanh toán",
  //   href: "/account?tab=payment",
  //   icon: appImages.CreditCard,
  //   tabKey: "payment",
  // },
  {
    label: "Đơn hàng định kỳ",
    href: "/account?tab=recurring-order",
    icon: appImages.Repeat,
    tabKey: "recurring-order",
  },
  // {
  //   label: "Đăng ký định kỳ",
  //   href: "/account?tab=subscription",
  //   icon: appImages.Repeat,
  //   tabKey: "subscription",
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
];

const generalItems = [
  // {
  //   label: "Câu hỏi thường gặp",
  //   href: "/account?tab=faq",
  //   icon: appImages.CircleHelp,
  //   tabKey: "faq",
  // },
  {
    label: "Thông báo",
    href: "/account?tab=notification",
    icon: appImages.Bell,
    tabKey: "notification",
  },
];

export default function DesktopUserMenuContent({
  name,
  avatar,
  onOpenLogoutModal,
}: Props) {
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");

  return (
    <>
      <div className="flex items-center gap-3 border-b p-3">
        <div className="h-8 w-8 overflow-hidden rounded-[6px]">
          <Image
            src={avatar || appImages.userDefault}
            width={32}
            height={32}
            alt="avatar"
            className="h-full w-full rounded-[6px] object-cover"
          />
        </div>
        <span className="font-semibold">{name}</span>
      </div>

      <div className="pt-2 text-sm">
        <h3 className="px-4 font-bold text-[#737373]">Tài khoản</h3>

        <div className="px-2">
          {accountItems.map((item) => (
            <DesktopMenuItem
              key={item.label}
              label={item.label}
              href={item.href}
              icon={item.icon}
              isActive={item.tabKey === currentTab}
            />
          ))}
        </div>

        <div className="my-2 border-t" />

        <h3 className="px-4 font-bold text-[#737373]">Thông tin chung</h3>

        <div className="px-2">
          {generalItems.map((item) => (
            <DesktopMenuItem
              key={item.label}
              label={item.label}
              href={item.href}
              icon={item.icon}
              isActive={item.tabKey === currentTab}
            />
          ))}
        </div>

        <div className="my-2 border-t" />

        <div className="px-2 pb-2">
          <DesktopMenuItem
            icon={appImages.LogOut}
            label="Đăng xuất"
            danger
            onClick={onOpenLogoutModal}
          />
        </div>
      </div>
    </>
  );
}

function DesktopMenuItem({
  label,
  href,
  onClick,
  danger,
  icon,
  isActive,
}: MenuItemProps) {
  const wrapperClass = isActive ? "flex items-center gap-2 rounded-[6px] bg-[#FFF8F5] px-4 hover:bg-[#FFF8F5]" : "flex items-center gap-2 rounded-[6px] px-4 hover:bg-gray-100";

  const textClass = danger ? "text-red-500" : isActive ? "text-[#EB5E25]" : "text-gray-700";

  const content = (
    <>
      {icon && (
        <div className="h-4 w-4 shrink-0">
          <Image src={icon} alt={label} className="h-4 w-4 object-contain" />
        </div>
      )}

      <span className={`py-2 ${textClass}`}>{label}</span>
    </>
  );

  if (href) {
    return (
      <div className={wrapperClass}>
        <Link href={href} className={`flex w-full items-center gap-2 ${textClass}`}>
          {content}
        </Link>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-2 rounded-[6px] px-4 text-left hover:bg-gray-100 ${textClass}`}
    >
      {content}
    </button>
  );
}