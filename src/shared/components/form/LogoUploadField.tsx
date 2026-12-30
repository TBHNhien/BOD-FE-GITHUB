"use client";

import { useEffect, useId, useMemo, useRef, type ReactNode } from "react";
import { ImagePlus, Trash2, Upload, type LucideIcon } from "lucide-react";
import { AppButton } from "../data-display/AppButton";
import { SectionCard } from "../data-display/SectionCard";
import { cn } from "@/shared/utils/cn";
import { EntityLogo } from "../data-display/EntityLogo";
import { toast } from "../feedback/toast";

const MAX_LOGO_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
const ACCEPTED_EXTENSIONS = /\.(png|jpe?g|webp|gif)$/i;

export interface LogoUploadFieldProps {
  label: string;
  /** Khung section độc lập; mặc định giữ bố cục field để dùng trong form/drawer. */
  asSection?: boolean;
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
  asSection = false,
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
  const hintId = useId();
  const FallbackIcon = fallbackIcon;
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

  const content = (
    <div
      className={cn(
        "flex flex-wrap items-start gap-4",
        !asSection && "border-border bg-muted/20 items-center gap-3.5 rounded-xl border p-3",
      )}
    >
      {preview ??
        (asSection && !hasLogo ? (
          <FallbackIcon aria-hidden className="text-primary size-6 shrink-0" />
        ) : (
          <EntityLogo
            src={effectiveUrl}
            alt={alt}
            fallbackIcon={fallbackIcon}
            size="lg"
            framed={!asSection}
          />
        ))}
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.webp,.gif,image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            aria-label={label}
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
            aria-describedby={hint ? hintId : undefined}
            onClick={() => inputRef.current?.click()}
          >
            {hasLogo ? replaceLabel : uploadLabel}
          </AppButton>
          {hasLogo && onRemove && !disabled && (
            <AppButton
              type="button"
              size="sm"
              variant="destructive"
              disabled={loading}
              leftIcon={<Trash2 className="size-3.5" />}
              onClick={() => void onRemove()}
            >
              {removeLabel}
            </AppButton>
          )}
        </div>
        {asSection && pendingFile && (
          <p aria-live="polite" className="text-foreground text-sm font-medium break-all">
            {pendingFile.name}
          </p>
        )}
        {hint && (
          <p id={hintId} className="text-muted-foreground text-xs">
            {hint}
          </p>
        )}
      </div>
    </div>
  );

  if (asSection)
    return (
      <SectionCard title={label} titleIcon={fallbackIcon}>
        {content}
      </SectionCard>
    );

  return (
    <div className="space-y-1.5">
      <p className="text-foreground text-sm font-medium">{label}</p>
      {content}
    </div>
  );
};
