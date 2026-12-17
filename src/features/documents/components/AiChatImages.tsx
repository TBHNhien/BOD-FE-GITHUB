"use client";

import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { FileText, ImageOff, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { aiChatQueries } from "../queries/ai-chat.queries";
import type { AiChatImage } from "../types/ai-chat.type";

const THUMB_BASE = "border-border bg-muted shrink-0 rounded-xl border object-cover";
const THUMB_CLASS = `${THUMB_BASE} size-24`;

/** Row of thumbnails above/inside a user message; images stay in send order. */
export const AiChatImageStrip = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-wrap justify-end gap-2">{children}</div>
);

/** Blob → object URL set straight on the DOM (no state), revoked on unmount; survives Strict Mode re-runs. */
const StoredImageView = ({ blob, image, alt }: { blob: Blob; image: AiChatImage; alt: string }) => {
  const linkRef = useRef<HTMLAnchorElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const link = linkRef.current;
    const img = imgRef.current;
    if (!link || !img) return;
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    img.src = objectUrl;
    return () => {
      link.removeAttribute("href");
      img.removeAttribute("src");
      URL.revokeObjectURL(objectUrl);
    };
  }, [blob]);

  return (
    <a
      ref={linkRef}
      target="_blank"
      rel="noopener noreferrer"
      title={image.fileName}
      className="focus-visible:ring-ring hover:ring-primary/40 shrink-0 rounded-xl transition-shadow duration-150 outline-none hover:ring-2 focus-visible:ring-2"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- blob URL of a private image, next/image cannot optimise it */}
      <img ref={imgRef} alt={alt} className={THUMB_CLASS} />
    </a>
  );
};

/** Saved image: private on the BE, so it is fetched with the session and shown through a blob URL. */
export const AiChatStoredImage = ({ image, index }: { image: AiChatImage; index: number }) => {
  const t = useTranslations("documents.ai");
  const { data: blob, isError } = useQuery(aiChatQueries.image(image.url));

  if (isError) {
    return (
      <div
        role="img"
        aria-label={t("imageLoadFailed")}
        title={t("imageLoadFailed")}
        className={`${THUMB_CLASS} text-muted-foreground flex items-center justify-center`}
      >
        <ImageOff className="size-5" aria-hidden />
      </div>
    );
  }

  if (!blob) return <div className={`${THUMB_CLASS} animate-pulse`} aria-hidden />;

  return <StoredImageView blob={blob} image={image} alt={t("imageAlt", { index: index + 1 })} />;
};

/** Attached document chip (PDF/Office/text); full name wraps, never truncated. Pass `onRemove` in the composer. */
export const AiChatLocalFile = ({ name, onRemove }: { name: string; onRemove?: () => void }) => {
  const t = useTranslations("documents.ai");
  return (
    <div className="border-border bg-muted/40 text-foreground relative flex max-w-64 items-start gap-2 rounded-xl border py-2 pr-6 pl-2.5 text-xs">
      <FileText className="text-primary mt-px size-4 shrink-0" aria-hidden />
      <span className="break-all">{name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={t("removeFile", { name })}
          className="bg-foreground text-background hover:bg-foreground/80 focus-visible:ring-ring absolute -top-1.5 -right-1.5 flex size-5 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 outline-none focus-visible:ring-2"
        >
          <X className="size-3" aria-hidden />
        </button>
      )}
    </div>
  );
};

/** Not-yet-saved image (composer or pending bubble); pass `onRemove` to show the remove button. */
export const AiChatLocalImage = ({
  src,
  name,
  onRemove,
  compact = false,
}: {
  src: string;
  name: string;
  onRemove?: () => void;
  compact?: boolean;
}) => {
  const t = useTranslations("documents.ai");
  return (
    <div className="relative shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
      <img
        src={src}
        alt={name}
        title={name}
        className={`${THUMB_BASE} ${compact ? "size-16" : "size-24"}`}
      />
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={t("removeImage", { name })}
          className="bg-foreground text-background hover:bg-foreground/80 focus-visible:ring-ring absolute -top-1.5 -right-1.5 flex size-5 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 outline-none focus-visible:ring-2"
        >
          <X className="size-3" aria-hidden />
        </button>
      )}
    </div>
  );
};
