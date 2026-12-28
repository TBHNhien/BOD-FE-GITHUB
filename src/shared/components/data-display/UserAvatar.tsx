"use client";

import { useState } from "react";
import { cn } from "@/shared/utils/cn";
import { computeInitials } from "@/shared/utils/user-avatar";

/** Ảnh tròn của người dùng; chưa có ảnh hoặc tải lỗi thì hiện chữ viết tắt. Tên phải hiện ở cạnh ảnh. */
export const UserAvatar = ({
  name,
  src,
  className,
}: {
  name: string;
  src?: string | null;
  className?: string;
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (src && failedSrc !== src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setFailedSrc(src)}
        className={cn("bg-muted size-7 shrink-0 rounded-full object-cover", className)}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        "bg-muted text-foreground border-muted-foreground/40 flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
        className,
      )}
    >
      {computeInitials(name)}
    </span>
  );
};
