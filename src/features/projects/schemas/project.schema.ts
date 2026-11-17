import { z } from "zod";
import { CODE_PATTERN } from "@/shared/config/input-pattern";
import {
  MAX_REUSABLE_ASSETS,
  PROJECT_ARCHITECTURE_LIST,
  PROJECT_STATUS_LIST,
} from "../constants/project.constants";

export const projectSchema = z
  .object({
    code: z
      .string()
      .trim()
      .toUpperCase()
      .min(3, "Mã dự án tối thiểu 3 ký tự.")
      .regex(CODE_PATTERN, "Mã dự án chỉ gồm chữ in hoa, số, dấu gạch ngang hoặc gạch dưới."),
    name: z.string().trim().min(3, "Tên dự án tối thiểu 3 ký tự."),
    businessUnit: z.string().min(1, "Vui lòng chọn đơn vị phụ trách."),
    domain: z.string().min(1, "Vui lòng chọn lĩnh vực triển khai."),
    pmName: z.string().trim().min(3, "Vui lòng nhập họ tên Giám đốc dự án."),
    architecture: z.enum(PROJECT_ARCHITECTURE_LIST, "Vui lòng chọn kiến trúc hệ thống."),
    techStack: z.string().trim().min(3, "Vui lòng nhập công nghệ sử dụng."),
    objective: z.string().trim().min(10, "Mục tiêu dự án tối thiểu 10 ký tự."),
    usage: z.string().trim().min(10, "Công dụng / giá trị mang lại tối thiểu 10 ký tự."),
    headcount: z.number().int("Số nhân sự phải là số nguyên.").min(1, "Tối thiểu 1 nhân sự."),
    manMonths: z.number().min(0.5, "Tối thiểu 0,5 man-month."),
    contractValue: z.number().min(0.1, "Doanh thu hợp đồng tối thiểu 0,1 tỷ VNĐ."),
    costBudget: z.number().min(0, "Chi phí dự toán không được âm."),
    actualCost: z.number().min(0, "Chi phí thực tế không được âm."),
    progress: z.number().min(0, "Tối thiểu 0%.").max(100, "Tối đa 100%."),
    status: z.enum(PROJECT_STATUS_LIST),
    startDate: z.string().min(1, "Vui lòng chọn ngày khởi động."),
    endDate: z.string().min(1, "Vui lòng chọn ngày nghiệm thu dự kiến."),
    reusableAssets: z
      .array(z.string().trim().min(1))
      .max(MAX_REUSABLE_ASSETS, `Tối đa ${MAX_REUSABLE_ASSETS} tài sản.`),
    lessonsLearned: z.string().trim(),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: "Ngày nghiệm thu dự kiến phải lớn hơn hoặc bằng ngày khởi động.",
    path: ["endDate"],
  });

export type ProjectFormValues = z.infer<typeof projectSchema>;
