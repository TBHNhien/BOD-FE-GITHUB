import {
  getRandomItem,
  randomDigits,
  randomInt,
  randomPersonName,
  uniqueSuffix,
} from "@/shared/utils/autofill.utils";
import {
  CRM_LEAD_NEED_TYPES,
  CRM_LEAD_PRIORITIES,
  CRM_LEAD_SOURCES,
} from "./constants/crm.constants";
import type { CrmLeadNeedType, CrmLeadPriority, CrmLeadSource } from "./types/crm.type";

const COMPANY_PREFIXES = ["Tập đoàn", "Công ty CP", "Công ty TNHH", "Tổng công ty"];
const COMPANY_NAMES = ["Nam Việt", "Thái Dương", "Đại An", "Bình Minh", "Tân Tiến", "Hưng Thịnh"];

const LEAD_TOPICS = [
  "Triển khai hệ thống CRM",
  "Giải pháp MebiHRM & Chấm công",
  "Chuyển đổi số quản trị vận hành",
  "Gói MebiOS tổng đài đa kênh",
];

export const buildRandomLeadForm = (): {
  name: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  source: CrmLeadSource;
  priority: CrmLeadPriority;
  needDescription: CrmLeadNeedType;
  notes: string;
} => {
  const suffix = uniqueSuffix();
  const person = randomPersonName();
  const baseCompany = getRandomItem(COMPANY_NAMES);
  const company = `${getRandomItem(COMPANY_PREFIXES)} ${baseCompany} ${suffix}`;
  return {
    name: `${getRandomItem(LEAD_TOPICS)} — ${baseCompany} ${suffix}`,
    companyName: company,
    contactName: person.fullName,
    email: `contact.${suffix.toLowerCase()}@mebisoft-demo.vn`,
    phone: `09${randomDigits(8)}`,
    source: getRandomItem(CRM_LEAD_SOURCES),
    priority: getRandomItem(CRM_LEAD_PRIORITIES),
    needDescription: getRandomItem(CRM_LEAD_NEED_TYPES),
    notes: "Khởi tạo nhanh dữ liệu kiểm thử cục bộ.",
  };
};

export const buildRandomCustomerForm = (): {
  code: string;
  name: string;
  taxCode: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  status: "ACTIVE" | "INACTIVE";
  onboardedDate: string;
} => {
  const suffix = uniqueSuffix();
  const person = randomPersonName();
  const company = `${getRandomItem(COMPANY_PREFIXES)} ${getRandomItem(COMPANY_NAMES)} ${suffix}`;
  return {
    code: `KH-${suffix}`,
    name: company,
    taxCode: `0${randomDigits(9)}`,
    contactName: person.fullName,
    email: `billing.${suffix.toLowerCase()}@mebisoft-demo.vn`,
    phone: `09${randomDigits(8)}`,
    address: "Quận 1, TP. Hồ Chí Minh",
    notes: "Khách hàng hiện hữu — dữ liệu kiểm thử cục bộ.",
    status: "ACTIVE",
    onboardedDate: new Date().toISOString().slice(0, 10),
  };
};

export const buildRandomConvertToCustomerForm = (): {
  taxCode: string;
  address: string;
  finalValue: string;
  closedAt: string;
  notes: string;
} => {
  const closeDate = new Date();
  return {
    taxCode: `0${randomDigits(9)}`,
    address: "Quận 1, TP. Hồ Chí Minh",
    finalValue: String(randomInt(1, 20) * 100_000_000),
    closedAt: closeDate.toISOString().slice(0, 10),
    notes: "Chốt thẳng từ Lead — dữ liệu kiểm thử cục bộ.",
  };
};

export const buildRandomOpportunityForm = (): {
  name: string;
  needDescription: CrmLeadNeedType;
  expectedValue: string;
  probability: number;
  expectedCloseDate: string;
  notes: string;
} => {
  const suffix = uniqueSuffix();
  const valueBillion = randomInt(2, 25);
  const closeDate = new Date();
  closeDate.setDate(closeDate.getDate() + randomInt(30, 120));
  return {
    name: `${getRandomItem(COMPANY_NAMES)} ${suffix} - Giải pháp MebiOS`,
    needDescription: getRandomItem(CRM_LEAD_NEED_TYPES),
    expectedValue: String(valueBillion * 1_000_000_000),
    probability: getRandomItem([20, 40, 60, 80]),
    expectedCloseDate: closeDate.toISOString().slice(0, 10),
    notes: "Cơ hội tạo nhanh cho kiểm thử cục bộ.",
  };
};
