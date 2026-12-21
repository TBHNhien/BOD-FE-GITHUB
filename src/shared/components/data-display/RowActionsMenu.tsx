"use client";

import type { ReactNode } from "react";
import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

export interface RowActionItem {
  key: string;
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
}

export interface RowActionsMenuProps {
  /** Mở bản ghi. Khi `readOnly`, hiển thị là "Xem chi tiết" (icon mắt) thay cho "Chỉnh sửa". */
  onEdit?: () => void;
  /** Người dùng không có quyền sửa — mở chi tiết ở chế độ chỉ xem. */
  readOnly?: boolean;
  /** Thao tác nghiệp vụ thêm, đặt giữa Sửa và Xoá (VD: ngừng sử dụng / kích hoạt lại). */
  extraActions?: readonly RowActionItem[];
  onDelete?: () => void;
  editLabel?: string;
  deleteLabel?: string;
}

export const RowActionsMenu = ({
  onEdit,
  readOnly = false,
  extraActions = [],
  onDelete,
  editLabel,
  deleteLabel,
}: RowActionsMenuProps) => {
  const t = useTranslations("common");

  if (!onEdit && !onDelete && extraActions.length === 0) return null;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      className="flex justify-end"
    >
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={t("rowActions")}>
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40">
          {Boolean(onEdit) && (
            <DropdownMenuItem onClick={onEdit} className="cursor-pointer gap-2">
              {readOnly ? <Eye className="size-3.5" /> : <Pencil className="size-3.5" />}
              {editLabel ?? (readOnly ? t("view") : t("edit"))}
            </DropdownMenuItem>
          )}
          {extraActions.map((action) => (
            <DropdownMenuItem
              key={action.key}
              onClick={action.onSelect}
              className="cursor-pointer gap-2"
            >
              {action.icon}
              {action.label}
            </DropdownMenuItem>
          ))}
          {Boolean(onDelete) && (
            <DropdownMenuItem
              onClick={onDelete}
              variant="destructive"
              className="cursor-pointer gap-2"
            >
              <Trash2 className="size-3.5" />
              {deleteLabel ?? t("delete")}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
