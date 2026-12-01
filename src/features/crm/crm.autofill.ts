import {
  getRandomItem,
  randomDigits,
  randomInt,
  randomPersonName,
  uniqueSuffix,
} from "@/shared/utils/autofill.utils";
import { CRM_LEAD_PRIORITIES, CRM_LEAD_SOURCES } from "./constants/crm.constants";
import type { CrmLeadPriority, CrmLeadSource } from "./types/crm.type";

const COMPANY_PREFIXES = ["Tập đoàn", "Công ty CP", "Công ty TNHH", "Tổng công ty"];
const COMPANY_NAMES = ["Nam Việt", "Thái Dương", "Đại An", "Bình Minh", "Tân Tiến", "Hưng Thịnh"];
const NEEDS = [
  "Triển khai hệ thống quản trị Ban Điều Hành (BOD Dashboard)",
  "Nâng cấp nền tảng CDP & chăm sóc khách hàng đa kênh",
  "Xây dựng kho dữ liệu tập trung (Data Warehouse)",
  "Tích hợp AI Chatbot tư vấn khách hàng 24/7",
];

export const buildRandomLeadForm = (): {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  source: CrmLeadSource;
  priority: CrmLeadPriority;
  needDescription: string;
  notes: string;
} => {
  const suffix = uniqueSuffix();
  const person = randomPersonName();
  const company = `${getRandomItem(COMPANY_PREFIXES)} ${getRandomItem(COMPANY_NAMES)} ${suffix}`;
  return {
    companyName: company,
    contactName: person.fullName,
    email: `contact.${suffix.toLowerCase()}@mebisoft-demo.vn`,
    phone: `09${randomDigits(8)}`,
    source: getRandomItem(CRM_LEAD_SOURCES),
    priority: getRandomItem(CRM_LEAD_PRIORITIES),
    needDescription: getRandomItem(NEEDS),
    notes: "Khởi tạo nhanh dữ liệu kiểm thử cục bộ.",
  };
};

export const buildRandomOpportunityForm = (): {
  name: string;
  expectedValue: string;
  probability: string;
  expectedCloseDate: string;
  notes: string;
} => {
  const suffix = uniqueSuffix();
  const valueBillion = randomInt(2, 25);
  const closeDate = new Date();
  closeDate.setDate(closeDate.getDate() + randomInt(30, 120));
  return {
    name: `${getRandomItem(COMPANY_NAMES)} ${suffix} - Giải pháp MebiOS`,
    expectedValue: String(valueBillion * 1_000_000_000),
    probability: String(getRandomItem([20, 40, 60, 80])),
    expectedCloseDate: closeDate.toISOString().slice(0, 10),
    notes: "Cơ hội tạo nhanh cho kiểm thử cục bộ.",
  };
};
