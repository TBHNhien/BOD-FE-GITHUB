"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";

/** Cuộn xuống → `true`, cuộn lên hoặc về đầu trang → `false`. */
const useScrollingDown = () => {
  const [isScrollingDown, setIsScrollingDown] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - lastY) < 8 && y > 0) return;
      setIsScrollingDown(y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return isScrollingDown;
};

/**
 * Nút nổi góc phải dưới dẫn tới 5.2 Tương Tác AI (quyền `Ai.Chat`, như menu). Là điều hướng nên dùng link;
 * chỉ hiện icon, rê chuột / focus bàn phím thì mở rộng thành capsule kèm nhãn. Ẩn ngay trên trang AI.
 * Dưới `lg`, nút ẩn khi cuộn xuống để không che số liệu.
 */
export const AiAssistantFab = () => {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isScrollingDown = useScrollingDown();

  if (pathname.startsWith(PATHS.DOCUMENTS.AI)) return null;

  return (
    <Can policy="Ai.Chat">
      <Link
        href={PATHS.DOCUMENTS.AI}
        aria-label={t("documentsAi")}
        className={cn(
          "group bg-brand text-brand-foreground focus-visible:ring-ring fixed right-4 bottom-4 z-30 inline-flex h-12 items-center rounded-full px-3.5 shadow-lg transition-[translate,opacity,visibility] duration-200 outline-none hover:shadow-xl focus-visible:ring-2 focus-visible:ring-offset-2 motion-reduce:transition-none sm:right-6 sm:bottom-6",
          isScrollingDown && "max-lg:invisible max-lg:translate-y-20 max-lg:opacity-0",
        )}
      >
        <Sparkles aria-hidden className="size-5 shrink-0" />
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-200 group-hover:ml-2 group-hover:max-w-40 group-focus-visible:ml-2 group-focus-visible:max-w-40 motion-reduce:transition-none">
          {t("documentsAi")}
        </span>
      </Link>
    </Can>
  );
};
