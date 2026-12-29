"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";

/** Ảnh tròn của người dùng; chưa có ảnh hoặc tải lỗi thì hiện avatar mặc định. Tên phải hiện ở cạnh ảnh. */
export const UserAvatar = ({
  src,
  className,
}: {
  name: string;
  src?: string | null;
  className?: string;
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <Image
      src={src && failedSrc !== src ? src : "/images/default-avatar.png"}
      alt=""
      width={512}
      height={512}
      unoptimized
      loading="lazy"
      onError={() => {
        if (src) setFailedSrc(src);
      }}
      className={cn("bg-muted size-7 shrink-0 rounded-full object-cover", className)}
    />
  );
};
