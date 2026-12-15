"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { PATHS } from "@/shared/config/paths";

/**
 * Nút nổi góc phải dưới dẫn tới 5.2 Tương Tác AI (quyền `Ai.Chat`, như menu). Là điều hướng nên dùng link;
 * chỉ hiện icon, rê chuột / focus bàn phím thì mở rộng thành capsule kèm nhãn. Ẩn ngay trên trang AI.
 */
export const AiAssistantFab = () => {
  const t = useTranslations("nav");
  const pathname = usePathname();

  if (pathname.startsWith(PATHS.DOCUMENTS.AI)) return null;

  return (
    <Can policy="Ai.Chat">
      <Link
        href={PATHS.DOCUMENTS.AI}
        aria-label={t("documentsAi")}
        className="group bg-brand text-brand-foreground focus-visible:ring-ring fixed right-4 bottom-4 z-30 inline-flex h-12 items-center rounded-full px-3.5 shadow-lg outline-none hover:shadow-xl focus-visible:ring-2 focus-visible:ring-offset-2 sm:right-6 sm:bottom-6"
      >
        <Sparkles aria-hidden className="size-5 shrink-0" />
        <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-200 group-hover:ml-2 group-hover:max-w-40 group-focus-visible:ml-2 group-focus-visible:max-w-40 motion-reduce:transition-none">
          {t("documentsAi")}
        </span>
      </Link>
    </Can>
  );
};
