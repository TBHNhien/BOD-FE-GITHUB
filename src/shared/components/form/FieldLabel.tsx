"use client";

import { CircleHelp } from "lucide-react";
import { Label } from "@/shared/ui/label";
import { AppTooltip } from "../data-display/AppTooltip";

export interface FieldLabelProps {
  htmlFor: string;
  label: string;
  required?: boolean;
  /** Giải thích ngắn hiện khi hover / focus / chạm vào biểu tượng `?` cạnh nhãn. */
  tooltip?: string;
}

/** Biểu tượng `?` mở phần giải thích, dùng chung cho nhãn ô nhập, công tắc và đầu dòng bảng nhập liệu. */
export const FieldTooltip = ({ content }: { content: string }) => (
  <AppTooltip content={content} side="top" align="start" className="whitespace-pre-line">
    <button
      type="button"
      aria-label={content}
      className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 shrink-0 rounded-full outline-none focus-visible:ring-2"
    >
      <CircleHelp className="size-3.5" />
    </button>
  </AppTooltip>
);

export const FieldLabel = ({ htmlFor, label, required = false, tooltip }: FieldLabelProps) => (
  <span className="inline-flex items-center gap-1.5">
    <Label htmlFor={htmlFor} className="text-foreground gap-0 text-sm font-medium">
      {label}
      {required && <span className="text-destructive ml-0.5">*</span>}
    </Label>
    {Boolean(tooltip) && <FieldTooltip content={tooltip!} />}
  </span>
);
