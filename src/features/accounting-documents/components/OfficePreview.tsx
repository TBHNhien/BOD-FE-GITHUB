"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { DetailedSheet } from "read-excel-file/browser";
import { Skeleton, Tabs, TabsList, TabsTrigger } from "@/shared/components";
import { getNumberLocale } from "@/shared/utils/active-locale";
import { cn } from "@/shared/utils/cn";
import { formatExcelCell, layoutMergedCells } from "../utils/excel-cell.utils";

interface OfficePreviewProps {
  blob: Blob;
  title: string;
  /** Không đọc được (hỏng, đặt mật khẩu…): khung cha chuyển sang tải file về máy. */
  onUnreadable: (blob: Blob) => void;
}

const SAFE_LINK = /^(https?:|mailto:|tel:)/i;

/** Link trong file do người khác soạn: chỉ giữ link web, thư, điện thoại; link trong trang giữ nguyên. */
const secureLinks = (doc: Document) => {
  doc.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href") ?? "";
    if (href.startsWith("#")) return;
    if (!SAFE_LINK.test(href.trim())) {
      link.removeAttribute("href");
      return;
    }
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
};

// `safe center`: màn hẹp hơn trang giấy thì canh từ mép trái, canh giữa sẽ khuất mất phần đầu dòng.
const WORD_FRAME = `<!doctype html><html><head><style>
body { margin: 0; background: gray; }
body .docx-wrapper { align-items: safe center; }
</style></head><body></body></html>`;

/** Dựng trong iframe chặn script: nội dung và CSS của file Word không chạm được vào trang. */
export const WordPreview = ({ blob, title, onUnreadable }: OfficePreviewProps) => {
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const [frameReady, setFrameReady] = useState(false);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const doc = frameRef.current?.contentDocument;
    if (!frameReady || !doc) return;
    let cancelled = false;

    const render = async () => {
      try {
        const { renderAsync } = await import("docx-preview");
        const body = doc.createElement("div");
        await renderAsync(blob, body, body, { useBase64URL: true, renderAltChunks: false });
        if (cancelled) return;
        doc.body.replaceChildren(body);
        secureLinks(doc);
        setRendered(true);
      } catch {
        if (!cancelled) onUnreadable(blob);
      }
    };
    void render();
    return () => {
      cancelled = true;
    };
  }, [blob, frameReady, onUnreadable]);

  return (
    <div className="border-border relative min-h-56 w-full flex-1 overflow-hidden rounded-xl border">
      {!rendered && <Skeleton className="absolute inset-0 rounded-xl" />}
      <iframe
        ref={frameRef}
        title={title}
        sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        srcDoc={WORD_FRAME}
        onLoad={() => setFrameReady(true)}
        className="absolute inset-0 size-full"
      />
    </div>
  );
};

// shortcut: chỉ dựng 500 dòng × 50 cột đầu mỗi sheet, cần xem hết trên web thì chuyển sang bảng ảo hóa.
const MAX_ROWS = 500;
const MAX_COLUMNS = 50;

const SheetTable = ({ sheet }: { sheet: DetailedSheet }) => {
  const rows = sheet.cells.slice(0, MAX_ROWS);
  const columnCount = Math.min(MAX_COLUMNS, Math.max(0, ...rows.map((row) => row.length)));
  const columns = Array.from({ length: columnCount }, (_, index) => index);

  const { spans, covered } = layoutMergedCells(sheet.mergedCells, rows.length, columnCount);

  return (
    <table className="border-collapse text-sm">
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {columns.map((column) => {
              const key = `${rowIndex}:${column}`;
              if (covered.has(key)) return null;
              const cell = row[column];
              return (
                <td
                  key={column}
                  {...spans.get(key)}
                  className={cn(
                    "border-border h-9 max-w-96 min-w-20 border px-3 py-1.5 align-top break-words whitespace-pre-wrap",
                    typeof cell?.value === "number" && "text-right whitespace-nowrap tabular-nums",
                  )}
                >
                  {formatExcelCell(cell, getNumberLocale())}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

/** Chỉ hiện số liệu theo từng sheet; màu, biểu đồ và công thức xem trong file tải về. */
export const ExcelPreview = ({ blob, title, onUnreadable }: OfficePreviewProps) => {
  const t = useTranslations("accountingDocuments.preview");
  const [sheets, setSheets] = useState<DetailedSheet[] | null>(null);
  const [active, setActive] = useState("0");

  useEffect(() => {
    let cancelled = false;
    const read = async () => {
      try {
        const { default: readExcelFile } = await import("read-excel-file/browser");
        const result = await readExcelFile(blob, { detailed: true });
        if (!cancelled) setSheets(result);
      } catch {
        if (!cancelled) onUnreadable(blob);
      }
    };
    void read();
    return () => {
      cancelled = true;
    };
  }, [blob, onUnreadable]);

  if (!sheets) return <Skeleton className="min-h-56 w-full flex-1 rounded-xl" />;

  const sheet = sheets[Number(active)];
  const isCut =
    sheet && (sheet.cells.length > MAX_ROWS || sheet.cells.some((row) => row.length > MAX_COLUMNS));

  return (
    <div className="flex min-h-56 flex-1 flex-col gap-3">
      {sheets.length > 1 && (
        <Tabs value={active} onValueChange={setActive}>
          <TabsList>
            {sheets.map((item, index) => (
              <TabsTrigger key={item.sheet} value={String(index)}>
                {item.sheet}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}
      <p className="text-muted-foreground text-sm">
        {isCut ? t("excelCut", { rows: MAX_ROWS, columns: MAX_COLUMNS }) : t("excelNote")}
      </p>
      <div
        role="region"
        aria-label={title}
        tabIndex={0}
        className="border-border min-h-0 flex-1 overflow-auto rounded-xl border"
      >
        {sheet && sheet.cells.length > 0 ? (
          <SheetTable key={active} sheet={sheet} />
        ) : (
          <p className="text-muted-foreground p-4 text-sm">{t("excelEmpty")}</p>
        )}
      </div>
    </div>
  );
};
