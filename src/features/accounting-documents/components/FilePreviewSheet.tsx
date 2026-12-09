"use client";

import { useEffect, useMemo, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { callBlob } from "@/shared/api/handle-api";
import { AppButton, DetailSheet, ErrorState, Skeleton, toast } from "@/shared/components";
import { saveBlobAsFile } from "@/shared/utils/download.utils";

export interface FilePreviewTarget {
  title: string;
  fileName: string;
  /** Route BFF cùng domain trả nội dung file PDF. */
  url: string;
}

type PreviewKind = "pdf" | "image" | "download";

/** Chọn cách xử lý theo `Content-Type` BE trả về: PDF/ảnh xem trực tiếp, Word/Excel tải xuống. */
const resolvePreviewKind = (blob: Blob): PreviewKind => {
  const mime = blob.type.split(";")[0]!.trim().toLowerCase();
  if (mime === "application/pdf") return "pdf";
  if (mime === "image/png" || mime === "image/jpeg") return "image";
  return "download";
};

const BlobImage = ({ blob, title }: { blob: Blob; title: string }) => {
  const url = useMemo(() => URL.createObjectURL(blob), [blob]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={title} className="mx-auto max-h-[75vh] max-w-full object-contain" />;
};

/**
 * Component con chỉ mount bên trong Portal của `DetailSheet` khi đã có `Blob`,
 * đảm bảo `iframeRef.current` luôn tồn tại lúc `useEffect` gán `blob:#navpanes=0&view=FitH`.
 */
const PdfBlobFrame = ({ blob, title }: { blob: Blob; title: string }) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const node = iframeRef.current;
    if (!node) return;

    const objectUrl = URL.createObjectURL(blob);
    node.src = `${objectUrl}#navpanes=0&view=FitH`;
    return () => {
      node.removeAttribute("src");
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);
    };
  }, [blob]);

  return (
    <iframe
      ref={iframeRef}
      title={title}
      className="border-border h-[75vh] w-full rounded-xl border"
    />
  );
};

/**
 * Xem trước PDF private ngay trong trang (khung nửa màn hình):
 * Tải ngầm qua `fetch` (`callBlob`) → ép MIME `application/pdf` → gán `blob:#navpanes=0&view=FitH`
 * vào `ref` của `<iframe>` giống `FilePreviewModal` bên `recruitment-system` để IDM không bắt link tải về.
 */
export const FilePreviewSheet = ({
  target,
  onClose,
}: {
  target: FilePreviewTarget | null;
  onClose: () => void;
}) => {
  const t = useTranslations("accountingDocuments.preview");

  const contentQuery = useQuery({
    queryKey: ["pdf-preview", target?.url ?? ""],
    queryFn: ({ signal }) => callBlob(target!.url, { signal }),
    enabled: Boolean(target),
    gcTime: 0,
    staleTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const normalizedBlob = contentQuery.data ?? null;
  const kind = normalizedBlob ? resolvePreviewKind(normalizedBlob) : null;

  // Word/Excel: tải xuống một lần rồi đóng khung xem.
  const downloadedRef = useRef<Blob | null>(null);
  useEffect(() => {
    if (!normalizedBlob || !target || kind !== "download") return;
    if (downloadedRef.current === normalizedBlob) return;
    downloadedRef.current = normalizedBlob;
    saveBlobAsFile(normalizedBlob, target.fileName);
    toast.info(t("downloadedOffice"));
    onClose();
  }, [normalizedBlob, kind, target, onClose, t]);

  const handleOpenTab = () => {
    if (!normalizedBlob) return;
    const objectUrl = URL.createObjectURL(normalizedBlob);
    window.open(objectUrl, "_blank");
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
  };

  const handleDownload = () => {
    if (!normalizedBlob || !target) return;
    const objectUrl = URL.createObjectURL(normalizedBlob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = target.fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);
  };

  return (
    <DetailSheet
      open={Boolean(target)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      size="half"
      title={target?.title ?? ""}
      description={target?.fileName}
    >
      {Boolean(target) && (
        <div className="space-y-3">
          <div className="flex flex-wrap justify-end gap-2">
            <AppButton
              variant="outline"
              size="sm"
              disabled={!normalizedBlob}
              leftIcon={<ExternalLink className="size-3.5" />}
              onClick={handleOpenTab}
            >
              {t("openTab")}
            </AppButton>
            <AppButton
              variant="outline"
              size="sm"
              disabled={!normalizedBlob}
              leftIcon={<Download className="size-3.5" />}
              onClick={handleDownload}
            >
              {t("download")}
            </AppButton>
          </div>

          {contentQuery.isLoading && <Skeleton className="h-[75vh] w-full rounded-xl" />}

          {contentQuery.isError && (
            <ErrorState error={contentQuery.error} onRetry={() => void contentQuery.refetch()} />
          )}

          {!contentQuery.isLoading && !contentQuery.isError && kind === "pdf" && (
            <PdfBlobFrame blob={normalizedBlob!} title={target!.title} />
          )}
          {!contentQuery.isLoading && !contentQuery.isError && kind === "image" && (
            <BlobImage blob={normalizedBlob!} title={target!.title} />
          )}
        </div>
      )}
    </DetailSheet>
  );
};
