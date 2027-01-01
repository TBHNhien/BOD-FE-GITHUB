"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import { getSalutationAvatarGender, type UserSalutation } from "@/shared/types/user-salutation";

/** Uploaded photos take priority; the selected salutation selects the shared default portrait. */
export const UserAvatar = ({
  src,
  salutation,
  className,
}: {
  name: string;
  src?: string | null;
  salutation?: UserSalutation | null;
  className?: string;
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const portraitGender = getSalutationAvatarGender(salutation);
  const classes = cn("bg-muted size-7 shrink-0 rounded-full object-cover", className);

  const defaultSrc = portraitGender
    ? `/images/avatars/default-${portraitGender}.svg`
    : "/images/default-avatar.png";

  return (
    <Image
      src={src && failedSrc !== src ? src : defaultSrc}
      alt=""
      width={512}
      height={512}
      unoptimized
      loading="lazy"
      onError={() => {
        if (src) setFailedSrc(src);
      }}
      className={classes}
    />
  );
};
