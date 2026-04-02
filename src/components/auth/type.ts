import { StaticImageData } from "next/image";

export interface UserMenuProps {
    name?: string;
    onLogOut?: () => void;
    avatar: string;
}

export interface MenuItemData {
    label: string;
    href?: string;
    onClick?: () => void;
    danger?: boolean;
    icon?: StaticImageData;
    tabKey?: string;
    isActive?: boolean;
    onItemClick?: () => void;
}

export interface MenuSection {
    title: string;
    items: MenuItemData[];
}

export interface UserMenuContentProps {
    name: string;
    avatar: string;
    onCloseMenu: () => void;
    onOpenLogoutModal: () => void;
    isMobile?: boolean;
}