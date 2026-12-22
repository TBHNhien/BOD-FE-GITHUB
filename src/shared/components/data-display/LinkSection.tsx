"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { AppButton } from "./AppButton";
import { TruncatedText } from "./TruncatedText";

/** Card chứa một nhóm liên kết (Sản phẩm liên kết, Đối tác liên kết…) kèm nút hành động ở góc. */
export const LinkSection = ({
  title,
  action,
  className,
  children,
}: {
  title: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) => (
  <section
    className={cn("border-border bg-card rounded-2xl border px-5 py-4 shadow-2xs", className)}
  >
    <div className="flex items-center justify-between gap-3">
      <h3 className="text-foreground text-base font-semibold">{title}</h3>
      {action}
    </div>
    {children}
  </section>
);

export const LinkSectionEditButton = ({ onClick }: { onClick: () => void }) => {
  const t = useTranslations("common");
  return (
    <AppButton
      type="button"
      size="sm"
      variant="outline"
      leftIcon={<Pencil className="size-3.5" />}
      onClick={onClick}
    >
      {t("editLinks")}
    </AppButton>
  );
};

export interface LinkRow {
  /** Khóa dòng — cùng đối tượng có thể xuất hiện nhiều lần với vai trò khác nhau. */
  key: string;
  /** Tên gói dịch vụ, hiện phía trên tên sản phẩm. */
  planLabel?: string;
  name: string;
  relationLabel: string;
  notes?: string | null;
  /** Có thì tên là link sang trang chi tiết của đối tượng. */
  href?: string;
  /** Nội dung phụ bên phải (VD: badge trạng thái). */
  aside?: ReactNode;
}

export const LinkList = ({ rows, emptyText }: { rows: readonly LinkRow[]; emptyText?: string }) => {
  const t = useTranslations("common");

  if (rows.length === 0) {
    return <p className="text-muted-foreground mt-2 text-sm">{emptyText ?? t("noLinks")}</p>;
  }

  return (
    <ul className="divide-border mt-2 divide-y">
      {rows.map((row) => (
        <li key={row.key} className="flex items-baseline justify-between gap-3 py-3">
          <div className="min-w-0">
            {Boolean(row.planLabel) && (
              <p className="text-primary font-mono text-xs font-semibold">{row.planLabel}</p>
            )}
            {row.href ? (
              <Link
                href={row.href}
                className="text-foreground hover:text-primary text-sm leading-snug font-semibold transition-colors"
              >
                {row.name}
              </Link>
            ) : (
              <p className="text-foreground text-sm leading-snug font-semibold">{row.name}</p>
            )}
            {Boolean(row.notes) && (
              <TruncatedText
                text={row.notes!}
                lines={2}
                className="text-muted-foreground mt-0.5 text-xs"
              />
            )}
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="text-muted-foreground text-xs font-medium">{row.relationLabel}</span>
            {row.aside}
          </div>
        </li>
      ))}
    </ul>
  );
};
