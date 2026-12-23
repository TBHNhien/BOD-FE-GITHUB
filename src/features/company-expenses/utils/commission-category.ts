/**
 * Hoa hồng nhập một lần trên từng Dự án / CĐS / thuê bao MebiOS, BE tự cộng vào chi phí doanh nghiệp.
 * Nhóm này do người dùng tạo nên mã sinh theo tên — cùng quy tắc với `CompanyCommission.IsCategory` ở BE.
 */
export const isCommissionCategory = ({ code, name }: { code: string; name: string }): boolean =>
  /^(COMMISSION|HOA[-_]HONG)/i.test(code) ||
  name.normalize("NFD").replace(/\p{M}/gu, "").trim().toLowerCase().startsWith("hoa hong");
