'use client';

import { AccountTab } from '@/constants/account.constant';
import { useAccountTab } from '@/hook/useAccountTab';
import clsx from 'clsx';
import { AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Image, { type ImageProps } from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type ChildMenuItem = {
    label: string;
    tab: AccountTab;
};

type MenuItemProps = {
    icon: ImageProps['src'];
    label: string;
    href?: string;
    tab?: AccountTab;
    danger?: boolean;
    childrenItems?: ChildMenuItem[];
    onClick?: () => void;
};

const MenuItem = (props: MenuItemProps) => {
    const {
        icon,
        label,
        href = '#',
        tab,
        danger = false,
        childrenItems = [],
        onClick,
    } = props
    const currentTab = useAccountTab();
    const hasChildren = childrenItems.length > 0;
    const isChildActive = childrenItems.some((child) => child.tab === currentTab);

    const isActive = !!tab && currentTab === tab;
    const isGroupActive = isActive || isChildActive;
    const [open, setOpen] = useState(isChildActive);

    useEffect(() => {
        if (isChildActive) {
            setOpen(true);
        }
    }, [isChildActive]);

    const className = clsx(
        'flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left transition-colors',
        {
            'bg-[#FFF1EB] text-[#EB5E25]': isActive && !danger,
            'text-[#171717] hover:bg-[#F5F5F5]': !isActive && !danger,
            'text-[#DC2626] hover:bg-[#FEF2F2]': danger,
        }
    );

    const groupClassName = clsx(
        'flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left transition-colors',
        {
            'text-[#171717] hover:bg-[#F5F5F5]': !isGroupActive,
            'text-[#171717]': isGroupActive,
        }
    );

        if (hasChildren) {
        return (
            <div>
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className={groupClassName}
                >
                    <Image
                        src={icon}
                        alt={label}
                        width={16}
                        height={16}
                    />

                    <span className="flex-1 text-sm font-medium">
                        {label}
                    </span>

                    <ChevronDown
                        size={16}
                        className={clsx(
                            'transition-transform duration-200',
                            open && 'rotate-180'
                        )}
                    />
                </button>

                <AnimatePresence initial={false}>
                    {open && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="ml-6 rounded-[6px] px-2 overflow-hidden"
                        >
                            {childrenItems.map((child) => {
                                const childActive = currentTab === child.tab;

                                return (
                                    <Link
                                        key={child.tab}
                                        href={`/account?tab=${child.tab}`}
                                        className={clsx(
                                            'block rounded-[6px] px-3 py-2 text-sm transition-colors',
                                            {
                                                'bg-[#FFF1EB] font-semibold text-[#EB5E25]':
                                                    childActive,
                                                'text-[#525252] hover:bg-[#F5F5F5]':
                                                    !childActive,
                                            }
                                        )}
                                    >
                                        {child.label}
                                    </Link>
                                );
                            })}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    }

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