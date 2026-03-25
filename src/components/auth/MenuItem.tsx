'use client';

import { AccountTab } from '@/constants/account.constant';
import { useAccountTab } from '@/hook/useAccountTab';
import clsx from 'clsx';
import Image, { type ImageProps } from 'next/image';
import Link from 'next/link';

type MenuItemProps = {
    icon: ImageProps['src'];
    label: string;
    href?: string;
    tab?: AccountTab;
    danger?: boolean;
    onClick?: () => void;
};

const MenuItem = (props: MenuItemProps) => {
    const {
        icon,
        label,
        href = '#',
        tab,
        danger = false,
        onClick,
    } = props
    const currentTab = useAccountTab();
    const isActive = !!tab && currentTab === tab;

    const className = clsx(
        'flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left transition-colors',
        {
            'bg-[#FFF1EB] text-[#EB5E25]': isActive && !danger,
            'text-[#171717] hover:bg-[#F5F5F5]': !isActive && !danger,
            'text-[#DC2626] hover:bg-[#FEF2F2]': danger,
        }
    );

    if (onClick) {
        return (
            <button 
                type="button" 
                onClick={onClick} 
                className={className}
            >
                <Image 
                    src={icon} 
                    alt={label} 
                    width={16} 
                    height={16} 
                />
                <span className="text-sm font-medium">{label}</span>
            </button>
        );
    }

    return (
        <Link 
            href={href} 
            className={className}
        >
            <Image 
                src={icon} 
                alt={label} 
                width={16} 
                height={16} 
            />
            <span className="text-sm font-medium">{label}</span>
        </Link>
    );
};

export default MenuItem;