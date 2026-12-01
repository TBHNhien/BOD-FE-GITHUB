import { getRandomItem } from "@/shared/utils/autofill.utils";
import type { CreateWorkflowValues } from "../schemas/workflow.schema";

const CUSTOMERS = [
  "Công ty Hoàng Long",
  "Tập đoàn Đại Dương",
  "Công ty Phúc Thịnh",
  "Bách Khoa Corp",
];
const TITLES = [
  "Triển khai hệ thống quản trị doanh nghiệp",
  "Giải pháp giám sát IoT nhà máy",
  "Nền tảng báo cáo điều hành",
  "Tích hợp HRM và kế toán",
];

export const buildWorkflowAutofillValues = (): CreateWorkflowValues => ({
  customerName: getRandomItem(CUSTOMERS),
  title: getRandomItem(TITLES),
});
