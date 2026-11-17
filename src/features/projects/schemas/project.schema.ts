import { z } from "zod";
import { CODE_PATTERN } from "@/shared/config/input-pattern";
import { PROJECT_STATUS_LIST } from "../constants/project.constants";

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
    contractValue: z.number().min(0.1, "Giá trị hợp đồng tối thiểu 0,1 tỷ VNĐ."),
    costBudget: z.number().min(0, "Ngân sách chi phí không được âm."),
    manMonths: z.number().int("Man-month phải là số nguyên.").min(1, "Tối thiểu 1 man-month."),
    progress: z.number().min(0, "Tối thiểu 0%.").max(100, "Tối đa 100%."),
    status: z.enum(PROJECT_STATUS_LIST),
    startDate: z.string().min(1, "Vui lòng chọn ngày khởi động."),
    endDate: z.string().min(1, "Vui lòng chọn ngày nghiệm thu dự kiến."),
    techStack: z.string().trim().min(3, "Vui lòng nhập kiến trúc / tech stack."),
    description: z.string().trim().min(10, "Mô tả mục tiêu dự án tối thiểu 10 ký tự."),
  })
  .refine((data) => data.endDate >= data.startDate, {
    message: "Ngày nghiệm thu dự kiến phải lớn hơn hoặc bằng ngày khởi động.",
    path: ["endDate"],
  });

export type ProjectFormValues = z.infer<typeof projectSchema>;
