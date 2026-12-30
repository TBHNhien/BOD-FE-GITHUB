"use client";

import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Download, ExternalLink, RefreshCw } from "lucide-react";
import { useTranslations } from "next-intl";
import { callApi, callBlob, unwrapApiResult } from "@/shared/api/handle-api";
import { AppButton, DetailSheet, ErrorState, Skeleton, toast } from "@/shared/components";
import { saveBlobAsFile, saveUrlAsFile } from "@/shared/utils/download.utils";
import {
  directPreviewKind,
  isVideoFile,
  MAX_OFFICE_BYTES,
  OFFICE_MIME,
} from "../utils/file-preview.utils";
import { ExcelPreview, PowerPointPreview, WordPreview } from "./OfficePreview";

export interface FilePreviewTarget {
  title: string;
  fileName: string;
  /** Route BFF cùng domain trả nội dung file PDF. */
  url: string;
  /** Hỏi BE link nhúng SharePoint hoặc SAS inline trước, FILE_STREAM dùng route BFF. */
  previewApiUrl?: string;
  /** Hỏi BE link tải thẳng ngay lúc bấm vì link có hạn ngắn. */
  downloadApiUrl?: string;
}

interface DocumentPreviewResponse {
  mode: "EMBED_URL" | "DIRECT_URL" | "FILE_STREAM";
  previewUrl?: string | null;
  downloadUrl?: string | null;
  fallbackFileUrl?: string;
  contentType?: string;
  size?: number;
}

interface DocumentDownloadUrlResponse {
  mode: "DIRECT_URL" | "FILE_STREAM";
  downloadUrl: string | null;
  fallbackFileUrl?: string;
}

type PreviewContent =
  { embedUrl: string } | { videoUrl: string } | { blob: Blob } | { downloadOnly: true };

/** Link video thẳng từ kho lưu trữ, để trình duyệt tải tới đâu phát tới đó và tua được. */
const loadVideoUrl = async (
  { url, downloadApiUrl }: FilePreviewTarget,
  signal: AbortSignal,
): Promise<string> => {
  if (!downloadApiUrl) return url;
  const info = unwrapApiResult(
    await callApi<DocumentDownloadUrlResponse>(downloadApiUrl, undefined, "get", { signal }),
  );
  return (info.mode === "DIRECT_URL" && info.downloadUrl) || url;
};

const loadPreviewContent = async (
  target: FilePreviewTarget,
  signal: AbortSignal,
): Promise<PreviewContent> => {
  const { url, fileName, previewApiUrl } = target;
  const isVideo = isVideoFile(fileName);
  if (previewApiUrl) {
    const preview = unwrapApiResult(
      await callApi<DocumentPreviewResponse>(previewApiUrl, undefined, "get", { signal }),
    );
    if (preview.mode === "EMBED_URL" && preview.previewUrl) return { embedUrl: preview.previewUrl };
    if (preview.mode === "DIRECT_URL" && preview.downloadUrl) {
      const mime = preview.contentType?.split(";")[0]?.trim().toLowerCase() ?? "";
      const directKind = directPreviewKind(preview.contentType, preview.size);
      if (directKind === "embed") return { embedUrl: preview.downloadUrl };
      if (directKind === "video") return { videoUrl: preview.downloadUrl };
      if (directKind === "office") {
        const response = await fetch(preview.downloadUrl, {
          signal,
          credentials: "omit",
          referrerPolicy: "no-referrer",
        });
        if (!response.ok) throw new Error("labels.products.previewStorageFailed");
        const blob = await response.blob();
        return { blob: new Blob([blob], { type: mime }) };
      }
      return { downloadOnly: true };
    }
    if (!isVideo) return { blob: await callBlob(preview.fallbackFileUrl || url, { signal }) };
  }
  if (isVideo) return { videoUrl: await loadVideoUrl(target, signal) };
  return { blob: await callBlob(url, { signal }) };
};

type PreviewKind = "pdf" | "image" | "word" | "excel" | "powerpoint" | "download";

/** Slide nhiều ảnh nên nặng hơn, đổi lại chỉ dựng những trang đang cuộn tới. */
const MAX_POWERPOINT_BYTES = 50 * 1024 * 1024;

/** Chọn cách xử lý theo Content-Type: PDF, ảnh, .docx, .xlsx, .pptx xem trực tiếp. */
const resolvePreviewKind = (blob: Blob): PreviewKind => {
  const mime = blob.type.split(";")[0]!.trim().toLowerCase();
  if (mime === "application/pdf") return "pdf";
  if (mime === "image/png" || mime === "image/jpeg") return "image";
  if (mime === `${OFFICE_MIME}presentationml.presentation`) {
    return blob.size > MAX_POWERPOINT_BYTES ? "download" : "powerpoint";
  }
  if (blob.size > MAX_OFFICE_BYTES) return "download";
  if (mime === `${OFFICE_MIME}wordprocessingml.document`) return "word";
  if (mime === `${OFFICE_MIME}spreadsheetml.sheet`) return "excel";
  return "download";
};

const BlobImage = ({ blob, title }: { blob: Blob; title: string }) => {
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Tạo link trong effect: Strict Mode chạy lại effect nên link tạo lúc render sẽ bị thu hồi trước khi ảnh kịp tải.
  useEffect(() => {
    const node = imgRef.current;
    if (!node) return;

    const objectUrl = URL.createObjectURL(blob);
    node.src = objectUrl;
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={imgRef} alt={title} className="mx-auto min-h-56 max-w-full flex-1 object-contain" />
  );
};

// Trình xem trong iframe (SharePoint, trình PDF của trình duyệt với file rất nhiều trang) sinh thanh
// trượt ngang dư ở đáy: cho iframe cao hơn khung đúng bằng thanh trượt rồi cắt đi.
const FRAME_BOX = "border-border relative min-h-56 w-full flex-1 overflow-hidden rounded-xl border";
const CROPPED_FRAME = "absolute top-0 left-0 h-[calc(100%+17px)] w-full";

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
    <div className={FRAME_BOX}>
      <iframe ref={iframeRef} title={title} className={CROPPED_FRAME} />
    </div>
  );
};

/** Phát video từ link trực tiếp; máy không giải mã được hoặc link hết hạn thì hiện lời nhắc tải xuống. */
const VideoPlayer = ({ url, title }: { url: string; title: string }) => {
  const t = useTranslations("accountingDocuments.preview");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [failed, setFailed] = useState(false);

  // Gỡ `src` khi đóng khung, nếu không trình duyệt vẫn tải tiếp video ở nền.
  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;

    node.src = url;
    return () => {
      node.removeAttribute("src");
      node.load();
    };
  }, [url]);

  if (failed) {
    return (
      <p role="status" className="text-muted-foreground text-sm">
        {t("videoFailed")}
      </p>
    );
  }
  return (
    <video
      ref={videoRef}
      controls
      playsInline
      preload="metadata"
      aria-label={title}
      onError={() => setFailed(true)}
      className="aspect-video w-full rounded-xl bg-black"
    />
  );
};

/** Trình xem của Microsoft cần thêm 1–2 giây sau khi có link nên giữ khung chờ tới lúc iframe tải xong. */
const EmbedFrame = ({ url, title }: { url: string; title: string }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={FRAME_BOX}>
      {!loaded && <Skeleton className="absolute inset-0 rounded-xl" />}
      <iframe
        src={url}
        title={title}
        allowFullScreen
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        className={CROPPED_FRAME}
      />
    </div>
  );
};

/**
 * Xem trước PDF private ngay trong trang (khung nửa màn hình):
 * Tải ngầm qua `fetch` (`callBlob`) → ép MIME `application/pdf` → gán `blob:#navpanes=0&view=FitH`
 * vào `ref` của `<iframe>` giống `FilePreviewModal` bên `recruitment-system` để IDM không bắt link tải về.
 * Tài liệu SharePoint có link nhúng thì iframe mở thẳng link đó; không được `fetch` link này (CORS).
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
    queryKey: ["pdf-preview", target?.url ?? "", target?.previewApiUrl ?? ""],
    queryFn: ({ signal }) => loadPreviewContent(target!, signal),
    enabled: Boolean(target),
    gcTime: 0,
    staleTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const content = contentQuery.data;
  const embedUrl = content && "embedUrl" in content ? content.embedUrl : null;
  const videoUrl = content && "videoUrl" in content ? content.videoUrl : null;
  const normalizedBlob = content && "blob" in content ? content.blob : null;
  const [unreadableBlob, setUnreadableBlob] = useState<Blob | null>(null);
  const previewKind = normalizedBlob ? resolvePreviewKind(normalizedBlob) : null;
  const kind = normalizedBlob && normalizedBlob === unreadableBlob ? "download" : previewKind;
  const isOffice = kind === "word" || kind === "excel" || kind === "powerpoint";

  // Định dạng không xem được: tải xuống một lần rồi đóng khung xem.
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
    if (embedUrl) {
      window.open(embedUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (!normalizedBlob) return;
    const objectUrl = URL.createObjectURL(normalizedBlob);
    window.open(objectUrl, "_blank");
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
  };

  const downloadMutation = useMutation({
    mutationFn: async ({ url, fileName, downloadApiUrl }: FilePreviewTarget) => {
      if (downloadApiUrl) {
        const info = unwrapApiResult(await callApi<DocumentDownloadUrlResponse>(downloadApiUrl));
        saveUrlAsFile(
          info.mode === "DIRECT_URL" && info.downloadUrl
            ? info.downloadUrl
            : info.fallbackFileUrl || `${url}?download=true`,
          fileName,
        );
        return;
      }
      if (normalizedBlob) saveBlobAsFile(normalizedBlob, fileName);
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <DetailSheet
      open={Boolean(target)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      size="wide"
      title={target?.title ?? ""}
      description={target?.fileName}
    >
      {Boolean(target) && (
        // Khung xem chiếm đúng phần còn lại của ngăn: màn thấp không bị hai lớp cuộn dọc.
        <div className="flex h-full flex-col gap-3">
          <div className="flex flex-wrap justify-end gap-2">
            {Boolean(target?.previewApiUrl || videoUrl) && (
              <AppButton
                variant="outline"
                size="sm"
                loading={contentQuery.isFetching}
                leftIcon={<RefreshCw className="size-3.5" />}
                onClick={() => void contentQuery.refetch()}
              >
                {t("reload")}
              </AppButton>
            )}
            {!isOffice && !videoUrl && (
              <AppButton
                variant="outline"
                size="sm"
                disabled={!normalizedBlob && !embedUrl}
                leftIcon={<ExternalLink className="size-3.5" />}
                onClick={handleOpenTab}
              >
                {t("openTab")}
              </AppButton>
            )}
            <AppButton
              variant="outline"
              size="sm"
              disabled={!normalizedBlob && !target?.downloadApiUrl}
              loading={downloadMutation.isPending}
              leftIcon={<Download className="size-3.5" />}
              onClick={() => downloadMutation.mutate(target!)}
            >
              {t("download")}
            </AppButton>
          </div>

          {content && "downloadOnly" in content && (
            <p role="status" className="text-muted-foreground text-sm">
              {t("downloadOnly")}
            </p>
          )}
          {contentQuery.isLoading && <Skeleton className="min-h-56 w-full flex-1 rounded-xl" />}

          {contentQuery.isError && (
            <ErrorState error={contentQuery.error} onRetry={() => void contentQuery.refetch()} />
          )}

          {!contentQuery.isError && embedUrl && (
            <EmbedFrame key={embedUrl} url={embedUrl} title={target!.title} />
          )}
          {!contentQuery.isError && videoUrl && (
            <VideoPlayer key={videoUrl} url={videoUrl} title={target!.title} />
          )}
          {!contentQuery.isLoading && !contentQuery.isError && kind === "pdf" && (
            <PdfBlobFrame blob={normalizedBlob!} title={target!.title} />
          )}
          {!contentQuery.isLoading && !contentQuery.isError && kind === "image" && (
            <BlobImage blob={normalizedBlob!} title={target!.title} />
          )}
          {!contentQuery.isLoading && !contentQuery.isError && kind === "word" && (
            <WordPreview
              blob={normalizedBlob!}
              title={target!.title}
              onUnreadable={setUnreadableBlob}
            />
          )}
          {!contentQuery.isLoading && !contentQuery.isError && kind === "excel" && (
            <ExcelPreview
              blob={normalizedBlob!}
              title={target!.title}
              onUnreadable={setUnreadableBlob}
            />
          )}
          {!contentQuery.isLoading && !contentQuery.isError && kind === "powerpoint" && (
            <PowerPointPreview
              blob={normalizedBlob!}
              title={target!.title}
              onUnreadable={setUnreadableBlob}
            />
          )}
        </div>
      )}
    </DetailSheet>
  );
};
