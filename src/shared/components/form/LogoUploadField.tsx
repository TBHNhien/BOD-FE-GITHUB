"use client";

import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { ImagePlus, Trash2, Upload, type LucideIcon } from "lucide-react";
import { AppButton } from "../data-display/AppButton";
import { EntityLogo } from "../data-display/EntityLogo";
import { toast } from "../feedback/toast";

const MAX_LOGO_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
const ACCEPTED_EXTENSIONS = /\.(png|jpe?g|webp|gif)$/i;

export interface LogoUploadFieldProps {
  label: string;
  hint?: string;
  /** URL logo hiện tại đã lưu trên server (nếu có). */
  currentUrl?: string | null;
  /** File chọn tạm ở chế độ tạo mới (chưa upload lên server). */
  pendingFile?: File | null;
  fallbackIcon?: LucideIcon;
  /** Thay ô xem trước mặc định (vd: ảnh đại diện tròn). */
  preview?: ReactNode;
  alt: string;
  disabled?: boolean;
  loading?: boolean;
  uploadLabel: string;
  replaceLabel: string;
  removeLabel: string;
  invalidTypeMessage: string;
  tooLargeMessage: string;
  onSelectFile: (file: File) => void | Promise<void>;
  onRemove?: () => void | Promise<void>;
}

export const LogoUploadField = ({
  label,
  hint,
  currentUrl,
  pendingFile = null,
  fallbackIcon = ImagePlus,
  preview,
  alt,
  disabled = false,
  loading = false,
  uploadLabel,
  replaceLabel,
  removeLabel,
  invalidTypeMessage,
  tooLargeMessage,
  onSelectFile,
  onRemove,
}: LogoUploadFieldProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previewUrl = useMemo(
    () => (pendingFile ? URL.createObjectURL(pendingFile) : null),
    [pendingFile],
  );

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const effectiveUrl = previewUrl ?? currentUrl ?? null;
  const hasLogo = Boolean(effectiveUrl);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!ACCEPTED_TYPES.has(file.type) && !ACCEPTED_EXTENSIONS.test(file.name)) {
      toast.error(invalidTypeMessage);
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      toast.error(tooLargeMessage);
      return;
    }
    void onSelectFile(file);
  };

  return (
    <div className="space-y-1.5">
      <p className="text-foreground text-sm font-medium">{label}</p>
      <div className="border-border bg-muted/20 flex flex-wrap items-center gap-3.5 rounded-xl border p-3">
        {preview ?? (
          <EntityLogo src={effectiveUrl} alt={alt} fallbackIcon={fallbackIcon} size="lg" />
        )}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.gif,image/png,image/jpeg,image/webp,image/gif"
              className="hidden"
              disabled={disabled || loading}
              onChange={handleFileChange}
            />
            <AppButton
              type="button"
              size="sm"
              variant="outline"
              disabled={disabled}
              loading={loading}
              leftIcon={<Upload className="size-3.5" />}
              onClick={() => inputRef.current?.click()}
            >
              {hasLogo ? replaceLabel : uploadLabel}
            </AppButton>
            {hasLogo && onRemove && !disabled && (
              <AppButton
                type="button"
                size="sm"
                variant="outline"
                disabled={loading}
                leftIcon={<Trash2 className="size-3.5" />}
                onClick={() => void onRemove()}
              >
                {removeLabel}
              </AppButton>
            )}
          </div>
          {hint && <p className="text-muted-foreground text-xs">{hint}</p>}
        </div>
      </div>
    </div>
  );
};
