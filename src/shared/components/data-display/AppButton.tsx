"use client";

import type { ComponentProps, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/shared/ui/button";

export interface AppButtonProps extends ComponentProps<typeof Button> {
  loading?: boolean;
  leftIcon?: ReactNode;
}

export const AppButton = ({
  loading = false,
  leftIcon,
  disabled,
  children,
  className,
  ...props
}: AppButtonProps) => {
  const icon = loading ? <Loader2 className="animate-spin" /> : leftIcon;

  return (
    <Button disabled={Boolean(disabled || loading)} className={className} {...props}>
      <span className="inline-flex items-center justify-center gap-[inherit] leading-none">
        {icon}
        {children}
      </span>
    </Button>
  );
};
