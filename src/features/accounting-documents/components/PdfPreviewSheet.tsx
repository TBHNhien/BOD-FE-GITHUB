"use client";

import { useEffect, useMemo, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { callBlob } from "@/shared/api/handle-api";
import { AppButton, DetailSheet, ErrorState, Skeleton } from "@/shared/components";

export interface PdfPreviewTarget {
  title: string;
  fileName: string;
  /** Route BFF cùng domain trả nội dung file PDF. */
  url: string;
}

const normalizePdfBlob = (blob: Blob): Blob =>
  blob.type === "application/pdf" ? blob : new Blob([blob], { type: "application/pdf" });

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
export const PdfPreviewSheet = ({
  target,
  onClose,
}: {
  target: PdfPreviewTarget | null;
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

  const normalizedBlob = useMemo(
    () => (contentQuery.data ? normalizePdfBlob(contentQuery.data) : null),
    [contentQuery.data],
  );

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

          {!contentQuery.isLoading && !contentQuery.isError && Boolean(normalizedBlob) && (
            <PdfBlobFrame blob={normalizedBlob!} title={target!.title} />
          )}
        </div>
      )}
    </DetailSheet>
  );
};
