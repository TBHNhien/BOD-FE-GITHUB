import { tl } from "@/shared/utils/literal.utils";

/**
 * Tên danh mục là dữ liệu người dùng nhập (BE chỉ có tiếng Việt). Danh mục chuẩn có trong từ điển thì
 * hiển thị theo ngôn ngữ đang chọn; danh mục khác giữ nguyên. Bỏ qua phần viết tắt trong ngoặc.
 */
export const categoryLabel = (name: string) => {
  const bare = name.replace(/\s*\([^()]*\)\s*$/, "").trim();
  const key = bare.charAt(0).toUpperCase() + bare.slice(1).toLowerCase();
  const translated = tl(key);
  return translated === key ? name : translated;
};
