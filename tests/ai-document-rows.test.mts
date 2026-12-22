import assert from "node:assert/strict";
import { test } from "node:test";
import {
  collectAiDocuments,
  findRowDocument,
} from "../src/features/documents/utils/ai-document-rows.utils.ts";

const doc = (documentId: number, title: string, fileType: string, folderPath: string) => ({
  source: "company",
  documentId,
  title,
  fileName: `${title}.${fileType.toLowerCase()}`,
  fileType,
  folderPath,
  metadata: { webUrl: `https://mebisoft.sharepoint.com/${documentId}` },
});
const LISTED = [
  doc(1, "Mebichat", "PDF", "Slide / Mebichat"),
  doc(2, "MEBISOFT_MebiOS_Bao_Gia_v0.2", "XLSX", "Khung HĐ - Template Báo Giá"),
  doc(3, "MEBISOFT_MebiOS_Bao_Gia_v0.2", "DOCX", "Khung HĐ - Template Báo Giá"),
  doc(4, "CDP", "PPTX", "Slide / CDP"),
];
const documents = collectAiDocuments([JSON.stringify({ totalReturned: 4, documents: LISTED })]);
const COLUMNS = ["name", "folder", "type"];
const idOf = (row: Record<string, unknown>, columns = COLUMNS) =>
  findRowDocument(row, columns, documents)?.document.documentId;

test("gom tài liệu từ kết quả công cụ: đọc cả cây lồng nhau, gộp trùng, bỏ qua kết quả lỗi", () => {
  assert.equal(documents.length, 4);
  assert.equal(documents[0].webUrl, "https://mebisoft.sharepoint.com/1");
  const merged = collectAiDocuments([
    JSON.stringify({
      folders: [{ documents: [{ source: "company", documentId: 1, title: "A" }] }],
    }),
    JSON.stringify({ results: [{ source: "company", documentId: 1, folderPath: "Slide" }] }),
    '{"documentId": hỏng',
    "không phải JSON",
  ]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].title, "A");
  assert.equal(merged[0].folderPath, "Slide");
});

test("khớp dòng theo tên + loại file; hai file cùng tên khác loại không lẫn nhau", () => {
  const folder = "Khung HĐ - Template Báo Giá";
  const name = "MEBISOFT_MebiOS_Bao_Gia_v0.2";
  assert.equal(idOf({ name: "Mebichat", folder: "Slide / Mebichat", type: "PDF" }), 1);
  assert.equal(idOf({ name, folder, type: "XLSX" }), 2);
  assert.equal(idOf({ name, folder, type: ".docx" }), 3);
  assert.equal(idOf({ name: `${name}.docx`, folder }), 3);
  assert.equal(idOf({ name, folder }), undefined, "không rõ file nào thì không gắn link");
});

test("bảng không phải tài liệu thì không gắn link dù trùng tên", () => {
  assert.equal(idOf({ product: "CDP", price: 1200000 }, ["product", "price"]), undefined);
  assert.equal(idOf({ name: "Tài liệu lạ", folder: "Slide / CDP", type: "PPTX" }), undefined);
});

test("source + documentId AI ghi trong dòng được ưu tiên, kể cả khi tên hiển thị đã đổi", () => {
  const row = { no: 1, name: "Bảng giá MebiOS", source: "company", documentId: "2" };
  const match = findRowDocument(row, ["no", "name"], documents);
  assert.equal(match?.document.fileType, "XLSX");
  assert.equal(match?.columnKey, "name");
  assert.equal(idOf({ name: "Bảng giá", source: "company", documentId: 0 }), undefined);
});
