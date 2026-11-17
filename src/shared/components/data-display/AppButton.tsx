"use client";

import type { ComponentProps, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/utils/cn";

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
}: AppButtonProps) => (
  <Button
    disabled={Boolean(disabled || loading)}
    className={cn("cursor-pointer gap-2 font-medium", className)}
    {...props}
  >
    {loading ? <Loader2 className="size-4 animate-spin" /> : leftIcon}
    {children}
  </Button>
);
