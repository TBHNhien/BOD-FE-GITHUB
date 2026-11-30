const escapeCell = (value: string | number): string => `"${String(value).replace(/"/g, '""')}"`;

/** Tải CSV phía trình duyệt. Có BOM UTF-8 để Excel đọc đúng tiếng Việt. */
export const downloadCsv = (fileName: string, rows: readonly (readonly (string | number)[])[]) => {
  const csv = `﻿${rows.map((row) => row.map(escapeCell).join(",")).join("\r\n")}`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileName}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
