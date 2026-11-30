"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { RefreshCw } from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface FilterIconButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  /** Icon quay khi đang tải (nút làm mới). */
  spinning?: boolean;
  /** Nút nền xanh đặc, chữ trắng (nút phễu lọc ở ảnh 5-TQ). */
  solid?: boolean;
}

/** Nút tròn viền xanh trong hàng lọc (làm mới, đặt lại bộ lọc, tải xuống) — theo ảnh sếp. */
export const FilterIconButton = ({
  icon: Icon,
  label,
  onClick,
  disabled = false,
  spinning = false,
  solid = false,
}: FilterIconButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    title={label}
    className={cn(
      "focus-visible:ring-ring/50 inline-flex size-10 items-center justify-center rounded-full border shadow-2xs transition-colors outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
      solid
        ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
        : "border-primary/40 bg-card text-primary hover:bg-brand-soft",
    )}
  >
    <Icon className={cn("size-4", spinning && "animate-spin")} />
  </button>
);

interface OverviewFilterBarProps {
  /** Các pill lọc (`DashboardPeriodFilter variant="pill"`, `FilterPillSelect`…) theo thứ tự trong ảnh. */
  children: ReactNode;
  /** Nút làm mới; bỏ trống nếu màn không có (VD màn 4 dùng nút lọc + nút tải). */
  refresh?: { label: string; onRefresh: () => void; isRefreshing: boolean };
  /** Các nút tròn thêm vào cuối hàng (VD đặt lại bộ lọc, tải xuống). */
  trailing?: ReactNode;
}

/**
 * Hàng bộ lọc dưới tiêu đề các màn Tổng quan (theo ảnh sếp): các pill + nút tròn.
 * Pill nào BE chưa có tham số lọc thì chỉ có 1 lựa chọn mặc định (xem `BE-data-gap-phan-he-1-tong-quan.md`).
 */
export const OverviewFilterBar = ({ children, refresh, trailing }: OverviewFilterBarProps) => (
  <div className="flex flex-wrap items-center gap-3">
    {children}
    {refresh && (
      <FilterIconButton
        icon={RefreshCw}
        label={refresh.label}
        onClick={refresh.onRefresh}
        spinning={refresh.isRefreshing}
      />
    )}
    {trailing}
  </div>
);
