export const OFFICE_MIME = "application/vnd.openxmlformats-officedocument.";
export const MAX_OFFICE_BYTES = 20 * 1024 * 1024;

/** Nhận biết video từ tên file để không nạp cả file vào trình duyệt trước khi biết loại. */
export const isVideoFile = (fileName: string): boolean => /\.mp4$/i.test(fileName.trim());

/** PDF/ảnh/video dùng URL trực tiếp; chỉ nạp blob cho Office nằm trong giới hạn trình xem. */
export const directPreviewKind = (
  contentType: string | undefined,
  size: number | undefined,
): "embed" | "video" | "office" | "download" => {
  const mime = contentType?.split(";")[0]?.trim().toLowerCase() ?? "";
  if (
    mime === "application/pdf" ||
    ["image/png", "image/jpeg", "image/webp", "image/gif"].includes(mime)
  )
    return "embed";
  if (mime === "video/mp4") return "video";
  if (
    (mime === `${OFFICE_MIME}wordprocessingml.document` ||
      mime === `${OFFICE_MIME}spreadsheetml.sheet`) &&
    size != null &&
    size >= 0 &&
    size <= MAX_OFFICE_BYTES
  )
    return "office";
  return "download";
};
