"use client";

import { useId } from "react";
import { cn } from "@/shared/utils/cn";

interface SidebarWaveArtworkProps {
  collapsed?: boolean;
}

/**
 * Nền sóng 5 lớp cho Sidebar theo đúng thông số Figma:
 * chuyển sắc từ xanh bạc hà Mebisoft xuống dải lửa cam-đào và kem ấm ở đáy.
 */
export const SidebarWaveArtwork = ({ collapsed = false }: SidebarWaveArtworkProps) => {
  const id = useId();
  const gradMintTop = `${id}-mint-top`;
  const gradMintMid = `${id}-mint-mid`;
  const gradFire = `${id}-fire`;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden transition-opacity duration-300 select-none",
        collapsed ? "h-44 opacity-80 dark:opacity-20" : "h-[532px] max-h-[65%] dark:opacity-20",
      )}
    >
      <svg viewBox="0 0 260 532" preserveAspectRatio="none" className="size-full">
        <defs>
          <linearGradient id={gradMintTop} x1="34%" y1="0%" x2="72%" y2="95%">
            <stop offset="2.69%" stopColor="#D1FAE5" stopOpacity="0.52" />
            <stop offset="74.17%" stopColor="#F6FFED" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id={gradMintMid} x1="30%" y1="0%" x2="74%" y2="92%">
            <stop offset="5.32%" stopColor="#A7F3D0" stopOpacity="0.48" />
            <stop offset="86.02%" stopColor="#DCFCE7" stopOpacity="0.20" />
          </linearGradient>
          <linearGradient id={gradFire} x1="6%" y1="96%" x2="94%" y2="6%">
            <stop offset="9.48%" stopColor="#FD3F00" stopOpacity="0.62" />
            <stop offset="61.77%" stopColor="#F6821F" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFECE6" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <path d="M0 58 C56 30, 148 56, 260 0 V532 H0 Z" fill={`url(#${gradMintTop})`} />
        <path d="M0 182 C72 132, 166 154, 260 85 V532 H0 Z" fill={`url(#${gradMintMid})`} />
        <path d="M0 268 C78 228, 174 238, 260 195 V532 H0 Z" fill="#ECFDF5" fillOpacity="0.72" />
        <path d="M0 368 C68 308, 168 318, 260 265 V532 H0 Z" fill={`url(#${gradFire})`} />
        <path d="M0 436 C74 396, 172 404, 260 355 V532 H0 Z" fill="#FFF7ED" fillOpacity="0.75" />
      </svg>
    </div>
  );
};
