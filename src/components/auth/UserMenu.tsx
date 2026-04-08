"use client";

import Image from "next/image";
import { useState } from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { appImages } from "@/constants/appInfo";
import LogoutModal from "../modal/logoutModal";
import DesktopUserMenuContent from "./DesktopUserMenuContent";
import MobileUserMenuContent from "./MobileUserMenuContent";
import { useIsMobile } from "@/hook/useIsMobile";

interface Props {
    name?: string;
    onLogOut?: () => void;
    avatar: string;
}

export default function UserMenu(props: Props) {
    const [open, setOpen] = useState(false);
    const [confirmLogOutOpen, setConfirmLogOutOpen] = useState(false);
    const isMobile = useIsMobile();

    const { name = "User", avatar, onLogOut } = props;

    const handleOpenLogoutModal = () => {
        setOpen(false);
        setConfirmLogOutOpen(true);
    };

    const handleConfirmLogout = () => {
        setConfirmLogOutOpen(false);
        onLogOut?.();
    };

    const trigger = (
        <div
            className="h-8 w-8 md:h-10 md:w-10 cursor-pointer overflow-hidden rounded-[8px]"
            onClick={() => setOpen((prev) => !prev)}
        >
            <Image
                src={avatar || appImages.userDefault}
                width={40}
                height={40}
                alt="user"
                className="h-full w-full rounded-[8px] border object-cover"
            />
        </div>
    );

    if (isMobile) {
        return (
            <>
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>{trigger}</SheetTrigger>

                    <SheetContent
                        side="left"
                        className="w-full max-w-none border-r-0 p-0 sm:max-w-none"
                    >
                        <MobileUserMenuContent
                            name={name}
                            avatar={avatar}
                            onCloseMenu={() => setOpen(false)}
                            onOpenLogoutModal={handleOpenLogoutModal}
                        />
                    </SheetContent>
                </Sheet>

                <LogoutModal
                    isOpen={confirmLogOutOpen}
                    onClose={() => setConfirmLogOutOpen(false)}
                    onConfirm={handleConfirmLogout}
                />
            </>
        );
    }

    return (
        <>
            <HoverCard
                openDelay={100}
                closeDelay={200}
                open={open}
                onOpenChange={setOpen}
            >
                <HoverCardTrigger asChild>{trigger}</HoverCardTrigger>

                <HoverCardContent
                    align="end"
                    className="relative w-[240px] rounded-[8px] p-0 shadow-lg -bottom-[10px] -right-[2.4px] md:-right-5 before:absolute before:-top-2 before:right-[30px] before:h-4 before:w-4 before:rotate-45 before:border-l before:border-t before:bg-white"
                >
                <DesktopUserMenuContent
                    name={name}
                    avatar={avatar}
                    onOpenLogoutModal={handleOpenLogoutModal}
                />
                </HoverCardContent>
            </HoverCard>

            <LogoutModal
                isOpen={confirmLogOutOpen}
                onClose={() => setConfirmLogOutOpen(false)}
                onConfirm={handleConfirmLogout}
            />
        </>
    );
}