/** Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu: "Giáo dục" → "Giao duc". */
export const removeVietnameseTones = (text: string): string =>
  text.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");
