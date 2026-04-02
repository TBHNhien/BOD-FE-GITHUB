"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface Props {
  label: string;
  href?: string;
  onClick?: () => void;
  danger?: boolean;
  icon?: StaticImageData;
  onItemClick?: () => void;
  isActive?: boolean;
}

export default function MobileUserMenuItem(props: Props) {
    const {
        label,
        href,
        onClick,
        danger,
        icon,
        onItemClick,
        isActive,
    } = props
  const activeClass = isActive ? "bg-[#FFF8F5] text-[#EB5E25]" : danger ? "text-[#EF4444]" : "text-[#18181B] hover:bg-[#F8F8F8]";

  const iconWrapClass = isActive ? "text-[#EB5E25]" : danger ? "text-[#EF4444]" : "text-[#18181B]";

    const content = (
        <>
            {icon && (
                <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center ${iconWrapClass}`}
                >
                    <Image
                        src={icon}
                        alt={label}
                        className="h-5 w-5 object-contain"
                    />
                </div>
            )}
            <span className={`text-[14px] leading-5 ${isActive ? "font-medium" : "font-normal"}`}>
                {label}
            </span>
        </>
    );


    if (href) {
        return (
            <Link href={href} onClick={onItemClick} className={`flex min-h-[40px] w-full items-center gap-3 rounded-[10px] px-3 py-2 transition-colors ${activeClass}`}>
                {content}
            </Link>
        );
    }

    return (
        <button
            type="button"
            onClick={() => {
                onItemClick?.();
                onClick?.();
            }}
            className={`flex min-h-[40px] w-full items-center gap-3 rounded-[10px] px-3 py-2 transition-colors ${activeClass} text-left`}
        >
            {content}
        </button>
    );
}