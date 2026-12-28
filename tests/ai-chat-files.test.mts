import assert from "node:assert/strict";
import { test } from "node:test";
import {
  pickAcceptedFiles,
  pickAcceptedImages,
  pickPastedFiles,
} from "../src/features/documents/utils/ai-chat-images.utils.ts";

const MB = 1024 * 1024;
const file = (name: string, size: number, type = ""): File =>
  Object.defineProperty(new File([], name, { type }), "size", { value: size });
const reasons = (result: { rejected: { name: string; reason: string }[] }) =>
  result.rejected.map(({ name, reason }) => [name, reason]);

test("file rỗng có lý do riêng, không bị báo quá dung lượng", () => {
  const result = pickAcceptedFiles([], [file("rong.xlsx", 0), file("to.pdf", 20 * MB + 1)]);
  assert.deepEqual(reasons(result), [
    ["rong.xlsx", "empty"],
    ["to.pdf", "size"],
  ]);
  assert.equal(result.accepted.length, 0);
});

test("sai định dạng vẫn báo trước, kể cả khi file rỗng", () => {
  assert.deepEqual(reasons(pickAcceptedFiles([], [file("a.zip", 0)])), [["a.zip", "type"]]);
});

test("file rỗng không chiếm chỗ của file hợp lệ", () => {
  const files = [file("rong.csv", 0), ...[1, 2, 3, 4, 5].map((n) => file(`${n}.csv`, 10))];
  const result = pickAcceptedFiles([], files);
  assert.equal(result.accepted.length, 5);
  assert.deepEqual(reasons(result), [["rong.csv", "empty"]]);
});

test("ảnh rỗng cũng có lý do riêng", () => {
  const result = pickAcceptedImages(0, [
    file("rong.png", 0, "image/png"),
    file("to.png", 5 * MB + 1, "image/png"),
    file("ok.png", 5 * MB, "image/png"),
  ]);
  assert.deepEqual(reasons(result), [
    ["rong.png", "empty"],
    ["to.png", "size"],
  ]);
  assert.equal(result.accepted.length, 1);
});

const clipboard = (data: Record<string, string>, files: File[]) => ({
  files: files as unknown as FileList,
  types: [...Object.keys(data), ...(files.length > 0 ? ["Files"] : [])],
  getData: (type: string) => data[type] ?? "",
});
const pastedNames = (data: Record<string, string>, files: File[]) =>
  pickPastedFiles(clipboard(data, files)).map(({ name }) => name);
const screenshot = file("image.png", 10, "image/png");

test("dán ảnh chụp màn hình hoặc ảnh chép từ trang web thì lấy ảnh", () => {
  assert.deepEqual(pastedNames({}, [screenshot]), ["image.png"]);
  assert.deepEqual(pastedNames({ "text/html": '<img src="a.png">' }, [screenshot]), ["image.png"]);
});

test("dán tệp chép từ trình quản lý tệp thì lấy tệp, dù có kèm tên tệp dạng chữ", () => {
  assert.deepEqual(pastedNames({ "text/plain": "bao-gia.pdf" }, [file("bao-gia.pdf", 10)]), [
    "bao-gia.pdf",
  ]);
});

test("dán chữ từ Word, Excel thì giữ chữ, bỏ ảnh chụp kèm theo", () => {
  const cells = { "text/plain": "Doanh thu\t120", "text/html": "<table></table>" };
  assert.deepEqual(pastedNames(cells, [screenshot]), []);
  assert.deepEqual(pastedNames({ "text/plain": "Doanh thu", "text/rtf": "{}" }, [screenshot]), []);
  assert.deepEqual(pastedNames({ "text/plain": "Doanh thu" }, []), []);
});
