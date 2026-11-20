"use client";

import type { ReactNode } from "react";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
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
  onEdit?: () => void;
  /** Thao tác nghiệp vụ thêm, đặt giữa Sửa và Xoá (VD: ngừng sử dụng / kích hoạt lại). */
  extraActions?: readonly RowActionItem[];
  onDelete?: () => void;
  editLabel?: string;
  deleteLabel?: string;
}

export const RowActionsMenu = ({
  onEdit,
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
          <Button variant="ghost" size="icon-sm" aria-label="Row actions">
            <MoreHorizontal className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-40">
          {Boolean(onEdit) && (
            <DropdownMenuItem onClick={onEdit} className="cursor-pointer gap-2">
              <Pencil className="size-3.5" />
              {editLabel ?? t("edit")}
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
