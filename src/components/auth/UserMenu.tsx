"use client";

import Image from "next/image";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { appImages } from "@/constants/appInfo";
import { Arrow } from "@radix-ui/react-hover-card"
import Link from "next/link";

interface Props {
  name?: string;
  onLogOut?: () => void;
  avatar: string;
}

interface MenuItemProps {
  label: string;
  href?: string;
  onClick?: () => void;
  danger?: boolean;
}


export default function UserMenu(props: Props) {
    const { 
        name = "Tên tài khoản",
        avatar,
        onLogOut
    } = props;
    return (
        <HoverCard openDelay={100} closeDelay={200}>
            <HoverCardTrigger asChild>
                <div className="w-10 h-10 rounded-[8px] cursor-pointer">
                    <Image
                        src={avatar || appImages.userDefault}
                        width={40}
                        height={40}
                        alt="user"
                        className="object-contain border rounded-[8px]"
                    />
                </div>
            </HoverCardTrigger>
            <HoverCardContent
                align="end"
                className="relative w-[240px] p-0 rounded-[8px] -bottom-[10px] -right-5 shadow-lg before:absolute before:-top-2 before:right-[30px] before:w-4 before:h-4 before:bg-white before:rotate-45 before:border-t before:border-l"
            >
                <div className="p-3 border-b flex items-center gap-3">
                    <Image
                        src={appImages.userDefault}
                        width={32}
                        height={32}
                        alt="avatar"
                        className="rounded-[6px]"
                    />
                    <span className="font-semibold">{name}</span>
                </div>

                <div className="py-2 text-sm">
                    <MenuItem label="Tài khoản" href="#"/>
                    <MenuItem label="Thông tin cá nhân" href="#"/>
                    <MenuItem label="Địa chỉ nhận hàng" href="#"/>
                    <MenuItem label="Đơn hàng của tôi" href="#"/>
                    <MenuItem label="Quản lý thanh toán" href="#"/>
                    <MenuItem label="Đăng ký định kỳ" href="#"/>
                    <MenuItem label="Quy chế xếp hạng" href="#"/>
                    <MenuItem label="Lịch sử điểm thưởng" href="#"/>
                    <MenuItem label="Voucher" href="#"/>

                    <div className="border-t my-2" />

                    <MenuItem label="Câu hỏi thường gặp" href="#"/>
                    <MenuItem label="Thông báo" href="#"/>
                    <MenuItem 
                        label="Đăng xuất" 
                        danger 
                        onClick={onLogOut}
                    />
                </div>
            </HoverCardContent>
        </HoverCard>
    );
}

function MenuItem({ label, href, onClick, danger }: MenuItemProps) {
    const className = `px-4 py-2 cursor-pointer hover:bg-gray-100 cursor-pointer flex items-center ${danger ? "text-red-500" : "text-gray-700"}`;

    if (href) {
        return (
            <Link href={href} className={className}>
                {label}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={`${className} w-full text-left`}>
            {label}
        </button>
    );
}