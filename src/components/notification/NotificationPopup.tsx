"use client";

import React from "react";
import { X } from "lucide-react";
import { appImages } from "@/constants/appInfo";

interface NotificationPopupProps {
  title?: string;
  body?: string;
  imageUrl?: string;
  onClose: () => void;
  handleClickNotification: () => void;
}

export default function NotificationPopup({
  title,
  body,
  imageUrl,
  onClose,
  handleClickNotification,
}: NotificationPopupProps) {
  return (
    <div
      onClick={() => handleClickNotification()}
      className="fixed top-4 right-4 md:top-auto md:bottom-4 z-[99999] max-w-[320px] sm:max-w-[350px] w-full bg-white rounded-[8px] shadow-2xl border border-[#E5E5E5] p-3 md:p-4 transition-all duration-300 transform translate-y-0 opacity-100 flex items-start gap-3 cursor-pointer hover:bg-gray-50"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-2 right-2 text-[#0A0A0A] hover:text-gray-600 transition-colors p-1 rounded-[8px] hover:bg-gray-100"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>

      {imageUrl && (
        <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-[8px] overflow-hidden shrink-0 border border-[#E5E5E5] bg-gray-50 flex items-center justify-center">
          <img
            src={imageUrl ?? appImages.logoMebiFarm.src}
            alt="notification"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = appImages.logoMebiFarm.src;
            }}
          />
        </div>
      )}

      <div className="flex-1 pr-4 min-w-0">
        <h4 className="text-xs md:text-sm font-bold text-[#0A0A0A] line-clamp-1 mb-0.5 pr-2">
          {title || "Thông báo"}
        </h4>
        <p className="text-[11px] md:text-xs text-[#0A0A0A] line-clamp-2 leading-relaxed">
          {body || ""}
        </p>
      </div>
    </div>
  );
}
