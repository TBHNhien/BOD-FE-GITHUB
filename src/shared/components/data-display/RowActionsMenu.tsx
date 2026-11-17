"use client";

import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

export interface RowActionsMenuProps {
  onEdit?: () => void;
  onDelete?: () => void;
  editLabel?: string;
  deleteLabel?: string;
}

export const RowActionsMenu = ({
  onEdit,
  onDelete,
  editLabel,
  deleteLabel,
}: RowActionsMenuProps) => {
  const t = useTranslations("common");

  if (!onEdit && !onDelete) return null;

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
        <DropdownMenuContent align="end" className="w-40">
          {Boolean(onEdit) && (
            <DropdownMenuItem onClick={onEdit} className="cursor-pointer gap-2">
              <Pencil className="size-3.5" />
              {editLabel ?? t("edit")}
            </DropdownMenuItem>
          )}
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
