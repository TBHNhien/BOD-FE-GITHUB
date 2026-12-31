import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { ApiResultError } from "@/shared/api/errors";
import { documentLibraryKeys } from "../queries/document-library.queries";
import { NONE_OPTION, type DocumentFormValues } from "../schemas/document-library.schema";
import { createDocumentFolder, saveDocument } from "../services/document-library.service";
import type { FlatFolder } from "../utils/document-library.utils";
import { runPool } from "../utils/block-upload.utils";
import { titleFromFileName, uploadIssueOf, type PickedFile } from "../utils/upload-files.utils";

export interface BatchItem extends PickedFile {
  /** Lỗi của lần tải trước. */
  error?: string;
}

/** Số = % đã gửi (file ≤ 20 MB gửi một lần nên giữ 0 tới khi xong). */
export type BatchItemState = number | "done" | "failed";

export interface BatchProgress {
  done: number;
  total: number;
  /** % dung lượng đã gửi của cả danh sách. */
  percent: number;
  states: ReadonlyMap<File, BatchItemState>;
}

/** BE đề nghị 2 file cùng lúc, mỗi file lớn đã tự chia 4 block. */
const FILE_CONCURRENCY = 2;

export interface BatchResult {
  uploaded: number;
  failed: number;
  /** Người dùng đóng form khi đang tải. */
  stopped: boolean;
}

/**
 * Tải nhiều file / cả thư mục. BE chỉ nhận từng thư mục, từng file nên tạo dần cây thư mục rồi gửi 2 file cùng lúc.
 * Thư mục upload tay trùng tên ở cùng vị trí được dùng lại, để tải lại file lỗi không sinh thư mục trùng.
 */
export const useBatchUpload = (folders: readonly FlatFolder[]) => {
  const t = useTranslations("documents.manage.batch");
  const queryClient = useQueryClient();
  const [items, setItems] = useState<BatchItem[]>([]);
  const [progress, setProgress] = useState<BatchProgress | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;
    return () => controller.abort();
  }, []);

  const upload = async (values: DocumentFormValues): Promise<BatchResult> => {
    const signal = abortRef.current?.signal;
    const created = new Map<string, Promise<number>>();

    const childFolder = (parentId: number | null, name: string): Promise<number> => {
      const existing = folders.find(
        ({ node }) =>
          (node.parentId ?? null) === parentId &&
          node.name === name &&
          node.source === "MANUAL" &&
          node.isActive,
      );
      if (existing) return Promise.resolve(existing.node.id);
      const key = `${parentId}/${name}`;
      const pending =
        created.get(key) ??
        createDocumentFolder({
          parentId,
          name,
          description: null,
          icon: null,
          accessLevel: values.accessLevel,
          language: values.language,
          sortOrder: 0,
          isActive: true,
        }).then((res) => {
          if (!res.result) throw new ApiResultError(res.message, res);
          return res.data.id;
        });
      created.set(key, pending);
      return pending;
    };

    const uploadOne = async (
      { file, folders: path }: PickedFile,
      onProgress: (percent: number) => void,
    ) => {
      let folderId = values.folderId === NONE_OPTION ? null : Number(values.folderId);
      for (const name of path) folderId = await childFolder(folderId, name);
      const res = await saveDocument(
        {
          ...values,
          folderId: String(folderId),
          title: titleFromFileName(file.name),
          summary: "",
          file,
        },
        null,
        { signal, onProgress },
      );
      if (!res.result) throw new ApiResultError(res.message, res);
    };

    const queue = items.filter(({ file }) => uploadIssueOf(file) === null);
    const failed: BatchItem[] = [];
    let done = 0;
    const totalBytes = queue.reduce((sum, { file }) => sum + file.size, 0);
    const states = new Map<File, BatchItemState>();
    const publish = () => {
      let sentBytes = 0;
      for (const [file, state] of states)
        sentBytes += typeof state === "number" ? (file.size * state) / 100 : file.size;
      setProgress({
        done,
        total: queue.length,
        percent: (sentBytes / totalBytes) * 100,
        states: new Map(states),
      });
    };
    publish();

    await runPool(queue, FILE_CONCURRENCY, async (item) => {
      if (signal?.aborted) return;
      const setState = (state: BatchItemState) => {
        states.set(item.file, state);
        publish();
      };
      setState(0);
      let outcome: BatchItemState = "done";
      try {
        await uploadOne(item, setState);
      } catch (error) {
        if (signal?.aborted) return;
        outcome = "failed";
        // Rớt mạng / hết giờ: không có câu trả lời của BE nên không hiện lỗi kỹ thuật của trình duyệt.
        failed.push({
          ...item,
          error: error instanceof ApiResultError ? error.message : t("networkError"),
        });
      }
      done += 1;
      setState(outcome);
    });

    await queryClient.invalidateQueries({ queryKey: documentLibraryKeys.all });
    setProgress(null);
    setItems(failed);
    return {
      uploaded: done - failed.length,
      failed: failed.length,
      stopped: signal?.aborted ?? false,
    };
  };

  return { items, setItems, progress, upload };
};
