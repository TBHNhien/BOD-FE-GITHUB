import type { ComponentProps } from "react";
import { TabsList as BaseTabsList } from "@/shared/ui/tabs";
import { cn } from "@/shared/utils/cn";

export { Tabs, TabsContent, TabsTrigger } from "@/shared/ui/tabs";

/** Cuộn ngang bên trong khi không đủ chỗ (mobile) thay vì đẩy tràn cả trang. */
export const TabsList = ({ className, ...props }: ComponentProps<typeof BaseTabsList>) => (
  <BaseTabsList
    className={cn("max-w-full [scrollbar-width:none] justify-start overflow-x-auto", className)}
    {...props}
  />
);
