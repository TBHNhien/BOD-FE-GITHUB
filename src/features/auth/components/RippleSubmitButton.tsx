"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import { AppButton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

interface RipplePoint {
  id: number;
  x: number;
  y: number;
}

export interface RippleSubmitButtonProps {
  loading?: boolean;
  leftIcon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Nút gửi dạng capsule chuẩn Mebisoft kèm hiệu ứng gợn sóng khi nhấn (theo video mẫu).
 * Tự động tắt gợn sóng khi bật prefers-reduced-motion thông qua globals.css.
 */
export const RippleSubmitButton = ({
  loading = false,
  leftIcon,
  children,
  className,
}: RippleSubmitButtonProps) => {
  const [ripple, setRipple] = useState<RipplePoint | null>(null);

  const handlePointerDown = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setRipple({
      id: Date.now(),
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <AppButton
      type="submit"
      loading={loading}
      leftIcon={leftIcon}
      onMouseDown={handlePointerDown}
      className={cn(
        "relative h-10 w-full overflow-hidden font-semibold transition-all duration-200 hover:-translate-y-px hover:shadow-[0_10px_24px_-6px_color-mix(in_oklab,var(--primary)_50%,transparent)] active:translate-y-0",
        className,
      )}
    >
      {children}
      {Boolean(ripple) && ripple && (
        <span
          key={ripple.id}
          aria-hidden="true"
          onAnimationEnd={() => setRipple(null)}
          style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
          className="auth-btn-ripple bg-primary-foreground/35 pointer-events-none absolute size-24 rounded-full"
        />
      )}
    </AppButton>
  );
};
