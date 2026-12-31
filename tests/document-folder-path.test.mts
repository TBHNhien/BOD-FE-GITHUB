import assert from "node:assert/strict";
import { test } from "node:test";
import type {
  CompanyDocument,
  DocumentFolderTreeNode,
} from "../src/features/documents/types/document-library.type.ts";
import {
  findFolderPath,
  outdatedDocumentIds,
} from "../src/features/documents/utils/document-library.utils.ts";

const node = (id: number, children: DocumentFolderTreeNode[] = []) =>
  ({ id, children }) as DocumentFolderTreeNode;
const tree = [node(1, [node(2), node(3, [node(4)])]), node(5)];
const idsTo = (id: number | null) => findFolderPath(tree, id).map((folder) => folder.id);

test("đường đi tới thư mục gồm mọi thư mục cha", () => {
  assert.deepEqual(idsTo(4), [1, 3, 4]);
  assert.deepEqual(idsTo(5), [5]);
});

test("cấp gốc hoặc thư mục đã bị xoá thì rỗng", () => {
  assert.deepEqual(idsTo(null), []);
  assert.deepEqual(idsTo(99), []);
});

const doc = (id: number, updatedAt: string | null, more: Partial<CompanyDocument> = {}) =>
  ({
    id,
    folderId: 1,
    fileName: "Bảng Giá.pdf",
    source: "MANUAL",
    updatedAt,
    ...more,
  }) as CompanyDocument;
const outdated = (...docs: CompanyDocument[]) => [...outdatedDocumentIds(docs)].sort();

test("file trùng tên cùng thư mục: mọi bản trừ bản cập nhật sau cùng là bản cũ", () => {
  const old = doc(1, "2026-12-30T01:00:00Z");
  const mid = doc(2, "2026-12-30T02:00:00Z", { fileName: "bảng giá.PDF".normalize("NFD") });
  const latest = doc(3, "2026-12-30T02:00:00.5Z");
  assert.deepEqual(outdated(latest, mid, old), [1, 2]);
  assert.deepEqual(outdated(old, latest, mid), [1, 2]);
});

test("cùng giờ thì bản có id lớn hơn là bản mới", () => {
  assert.deepEqual(outdated(doc(1, null), doc(2, null)), [1]);
});

test("khác thư mục, khác tên hoặc từ SharePoint thì không tính là trùng", () => {
  const time = "2026-12-30T01:00:00Z";
  assert.deepEqual(
    outdated(
      doc(1, time),
      doc(2, time, { folderId: 2 }),
      doc(3, time, { fileName: "Báo Giá.pdf" }),
      doc(4, time, { source: "SHAREPOINT" }),
    ),
    [],
  );
});
