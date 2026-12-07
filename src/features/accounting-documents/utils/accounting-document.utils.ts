import type { StatusTone } from "@/shared/components";
import type { AccountingDocumentStatus } from "../types/accounting-document.type";

export const ACCOUNTING_STATUS_TONE: Record<AccountingDocumentStatus, StatusTone> = {
  RECONCILING: "warning",
  CLOSED: "success",
};

/**
 * Mở PDF private ở tab mới: mở tab TRƯỚC khi tải (trình duyệt chặn popup sau await),
 * rồi trỏ tab sang blob URL. Lỗi thì đóng tab và ném lại cho nơi gọi báo toast.
 */
export const openPdfInNewTab = async (load: () => Promise<Blob>): Promise<void> => {
  const tab = window.open("", "_blank");
  try {
    const blob = await load();
    const url = URL.createObjectURL(new Blob([blob], { type: blob.type || "application/pdf" }));
    if (tab) tab.location.href = url;
    else window.location.assign(url);
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } catch (error) {
    tab?.close();
    throw error;
  }
};
