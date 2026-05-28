import { appImages } from '@/constants/appInfo'
import Image from 'next/image'
import React from 'react'

interface TriggerNotificationProps extends React.ComponentPropsWithoutRef<'button'> {
  unreadCount: number;
}

const TriggerNotification = React.forwardRef<HTMLButtonElement, TriggerNotificationProps>(
  ({ unreadCount, ...props }, ref) => {
    return (
      <button
        ref={ref}
        {...props}
        className="relative w-8 h-8 md:w-10 md:h-10 cursor-pointer outline-none select-none flex items-center justify-center shrink-0 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] transition-all duration-200 shadow-sm"
      >
        <Image
          src={appImages.iconBell}
          alt="icon-bell"
          width={16}
          height={16}
          className="object-contain"
        />
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 min-w-[14px] h-4 md:h-5 p-1 bg-red-600 rounded-full flex items-center justify-center text-white shadow-sm">
            <span className="leading-[0px] text-[8px] md:text-[11px]">{unreadCount > 99 ? "99+" : unreadCount}</span>
          </span>
        )}
      </button>
    )
  }
)

TriggerNotification.displayName = 'TriggerNotification'

export default TriggerNotification