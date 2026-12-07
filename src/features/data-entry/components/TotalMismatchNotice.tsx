"use client";

import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";
import { formatMismatchAmount, type TotalMismatch } from "../utils/total-mismatch.utils";

/** Dòng nhắc "Tổng … T10 là 5 tỷ, các khoản thành phần cộng lại 4 tỷ, chênh 1 tỷ" — chỉ nhắc, không chặn lưu. */
export const TotalMismatchNotice = ({
  mismatches,
  hint,
}: {
  mismatches: readonly TotalMismatch[];
  hint?: string;
}) => {
  const t = useTranslations("dataEntry.totalMismatch");
  if (mismatches.length === 0) return null;

  return (
    <div
      role="status"
      className="border-warning/50 bg-warning-soft/40 space-y-1.5 rounded-xl border px-3 py-2.5"
    >
      <ul className="space-y-1">
        {mismatches.map((m) => (
          <li
            key={`${m.kind}-${m.month}`}
            className="text-foreground flex items-start gap-1.5 text-xs"
          >
            <AlertTriangle aria-hidden className="text-warning mt-0.5 size-3.5 shrink-0" />
            <span>
              {t(m.kind, {
                month: m.month,
                total: formatMismatchAmount(m.total),
                parts: formatMismatchAmount(m.parts),
                diff: formatMismatchAmount(Math.abs(m.diff)),
              })}
            </span>
          </li>
        ))}
      </ul>
      {Boolean(hint) && <p className="text-muted-foreground pl-5 text-xs">{hint}</p>}
    </div>
  );
};
