import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, ProgressBar } from "@/shared/components";
import { formatFileSize } from "@/shared/utils/download.utils";
import { tm } from "@/shared/utils/message.utils";
import type { BatchItem, BatchProgress } from "../hooks/use-batch-upload";
import { uploadIssueOf } from "../utils/upload-files.utils";

interface BatchUploadListProps {
  items: readonly BatchItem[];
  progress: BatchProgress | null;
  onRemove: (item: BatchItem) => void;
}

/** Danh sách file chờ tải lên: đường dẫn trong thư mục, dung lượng và lý do bị bỏ qua / lỗi. */
export const BatchUploadList = ({ items, progress, onRemove }: BatchUploadListProps) => {
  const t = useTranslations("documents.manage");
  const skipped = items.filter(({ file }) => uploadIssueOf(file) !== null).length;

  return (
    <div className="space-y-2">
      <p className="text-foreground text-xs font-medium" aria-live="polite">
        {progress
          ? t("batch.uploading", { done: progress.done, total: progress.total })
          : t("batch.summary", { count: items.length - skipped, skipped })}
      </p>
      {progress && (
        <ProgressBar
          value={progress.percent}
          className="h-1.5"
          ariaLabel={t("documents.createTitle")}
        />
      )}
      <ul className="border-border divide-border max-h-64 divide-y overflow-y-auto rounded-xl border">
        {items.map((item, index) => {
          const issue = uploadIssueOf(item.file);
          const state = progress?.states.get(item.file);
          const problem = issue ? t(`batch.issue.${issue}`) : item.error && tm(item.error);
          return (
            <li
              key={`${index}-${item.folders.join("/")}/${item.file.name}`}
              className="flex items-start justify-between gap-2 px-3 py-2 text-xs"
            >
              <div className="min-w-0 space-y-0.5">
                <p className="text-foreground break-all">
                  {[...item.folders, item.file.name].join(" / ")}
                </p>
                <p className="text-muted-foreground">
                  {formatFileSize(item.file.size)}
                  {state !== undefined && (
                    <span className="text-foreground font-medium">
                      {" · "}
                      {typeof state === "number"
                        ? t("batch.sending", { percent: state })
                        : t(`batch.state.${state}`)}
                    </span>
                  )}
                  {state === undefined && Boolean(problem) && (
                    <span className="text-destructive font-medium"> · {problem}</span>
                  )}
                </p>
              </div>
              {!progress && (
                <AppButton
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`${t("removeFile")}: ${item.file.name}`}
                  onClick={() => onRemove(item)}
                >
                  <X className="size-3.5" />
                </AppButton>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
