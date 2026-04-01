"use client";

import Image from "next/image";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { appImages } from "@/constants/appInfo";
import { Arrow } from "@radix-ui/react-hover-card"
import Link from "next/link";
import { StaticImageData } from "next/image";
import { useState } from "react";
import LogoutModal from "../modal/logoutModal";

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
  icon?: StaticImageData;
}


export default function UserMenu(props: Props) {
    const [open, setOpen] = useState(false);
    const [confirmLogOutOpen, setConfirmLogOutOpen] = useState(false);
    const { 
        name = "Tên tài khoản",
        avatar,
        onLogOut
    } = props;
    return (
        <>
        <HoverCard openDelay={100} closeDelay={200} open={open} onOpenChange={setOpen}>
            <HoverCardTrigger asChild>
                <div className="w-10 h-10 rounded-[8px] overflow-hidden cursor-pointer" onClick={() => setOpen((prev) => !prev)}>
                    <Image
                        src={avatar || appImages.userDefault}
                        width={40}
                        height={40}
                        alt="user"
                        className="object-cover border rounded-[8px]"
                    />
                </div>
            </HoverCardTrigger>
            <HoverCardContent
                align="end"
                className="relative w-[240px] p-0 rounded-[8px] -bottom-[10px] -right-[2.4px] md:-right-5 shadow-lg before:absolute before:-top-2 before:right-[30px] before:w-4 before:h-4 before:bg-white before:rotate-45 before:border-t before:border-l"
            >
                <div className="p-3 border-b flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[6px] overflow-hidden">
                        <Image
                            src={avatar || appImages.userDefault}
                            width={32}
                            height={32}
                            alt="avatar"
                            className="object-cover rounded-[6px]"
                        />
                    </div>
                    <span className="font-semibold">{name}</span>
                </div>

                <div className="pt-2 text-sm">
                    <h3 className="px-4 font-bold text-[#737373]">Tài khoản</h3>
                    <div className="px-2">
                        <MenuItem label="Thông tin cá nhân" href="/account?tab=information" icon={appImages.CircleUser}/>
                        <MenuItem label="Địa chỉ nhận hàng" href="/account?tab=address" icon={appImages.iconMapPin}/>
                        <MenuItem label="Đơn hàng của tôi" href="/account?tab=orders" icon={appImages.ShoppingCart}/>
                        <MenuItem label="Quản lý thanh toán" href="/account?tab=payment" icon={appImages.CreditCard}/>
                        <MenuItem label="Đăng ký định kỳ" href="/account?tab=subscription" icon={appImages.Repeat}/>
                        <MenuItem label="Quy chế xếp hạng" href="/account?tab=ranking" icon={appImages.Crown}/>
                        <MenuItem label="Lịch sử điểm thưởng" href="/account?tab=points" icon={appImages.History}/>
                        <MenuItem label="Voucher" href="/account?tab=voucher" icon={appImages.TicketPercent}/>
                    </div>

                    <div className="border-t my-2" />
                    <h3 className="px-4 font-bold text-[#737373]">Thông tin chung</h3>
                    <div className="px-2">
                        <MenuItem label="Câu hỏi thường gặp" href="/account?tab=faq" icon={appImages.CircleHelp}/>
                        <MenuItem label="Thông báo" href="/account?tab=notification" icon={appImages.Bell}/>
                    </div>
                    <div className="my-2 border-t" />
                    <div className="px-2">                        
                        <MenuItem 
                            icon={appImages.LogOut}
                            label="Đăng xuất" 
                            danger 
                            onClick={() => setConfirmLogOutOpen(true)}
                        /> 
                    </div>
                </div>
            </HoverCardContent>
        </HoverCard>
        <LogoutModal 
            isOpen={confirmLogOutOpen}
            onClose={() => setConfirmLogOutOpen(false)}
            onConfirm={() => {
                setConfirmLogOutOpen(false)
                onLogOut && onLogOut();
            }}
        />
        </>
    );
}

function MenuItem({ label, href, onClick, danger, icon }: MenuItemProps) {
    const className = `py-2 cursor-pointer flex items-center ${danger ? "text-red-500" : "text-gray-700"}`;

    if (href) {
        return (
            <div className="flex items-center px-4 gap-2 hover:bg-gray-100 ">
                {icon && (
                    <div className="w-4 h-4">
                        <Image 
                            src={icon}
                            alt="icon"
                        />
                    </div>
                )}
                <Link href={href} className={className}>
                    {label}
                </Link>
            </div>
        );
    }

    return (
        <button onClick={onClick} className={`${className} w-full text-left px-4 flex gap-2`}>
            {icon && (
                    <div className="w-4 h-4">
                        <Image 
                            src={icon}
                            alt="icon"
                        />
                    </div>
                )}
            {label}
        </button>
    );
}