import assert from "node:assert/strict";
import { test } from "node:test";
import type { DocumentFolderTreeNode } from "../src/features/documents/types/document-library.type.ts";
import { findFolderPath } from "../src/features/documents/utils/document-library.utils.ts";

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
