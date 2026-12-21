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

export const FieldLabel = ({ htmlFor, label, required = false, tooltip }: FieldLabelProps) => (
  <span className="inline-flex items-center gap-1.5">
    <Label htmlFor={htmlFor} className="text-foreground gap-0 text-sm font-medium">
      {label}
      {required && <span className="text-destructive ml-0.5">*</span>}
    </Label>
    {Boolean(tooltip) && (
      <AppTooltip content={tooltip} side="top" align="start">
        <button
          type="button"
          aria-label={tooltip}
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 rounded-full outline-none focus-visible:ring-2"
        >
          <CircleHelp className="size-3.5" />
        </button>
      </AppTooltip>
    )}
  </span>
);
