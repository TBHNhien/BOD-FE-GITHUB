import assert from "node:assert/strict";
import { test } from "node:test";
import {
  directPreviewKind,
  isVideoFile,
} from "../src/features/accounting-documents/utils/file-preview.utils.ts";

test("nhận ra video MP4 từ tên file, không phân biệt hoa thường", () => {
  assert.equal(isVideoFile("Giới thiệu.MP4"), true);
  assert.equal(isVideoFile("demo.mp4 "), true);
  assert.equal(isVideoFile("demo.mp4.pdf"), false);
});

test("video phát từ link trực tiếp dù nặng bao nhiêu", () => {
  assert.equal(directPreviewKind("video/mp4", 1536 * 1024 * 1024), "video");
  assert.equal(directPreviewKind("application/pdf", 1), "embed");
});
