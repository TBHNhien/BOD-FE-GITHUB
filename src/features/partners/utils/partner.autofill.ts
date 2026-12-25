import {
  getRandomItem,
  randomEmail,
  randomPersonName,
  randomPhoneNumber,
  randomStreetAddress,
  uniqueSuffix,
} from "@/shared/utils/autofill.utils";
import { PARTNER_STATUS, PARTNER_TYPE_PRESETS } from "../constants/partner.constants";
import type { PartnerFormValues } from "../schemas/partner.schema";
import type { PartnerContactFormValues } from "../schemas/partner-contact.schema";

export const buildContactAutofillValues = (): PartnerContactFormValues => ({
  name: randomPersonName().fullName,
  title: "",
  phone: randomPhoneNumber(),
  email: randomEmail("example.com"),
  notes: "",
});

const PARTNER_SAMPLE_NAMES = [
  "Công ty CP Năng lượng Xanh",
  "Tập đoàn Bán lẻ Phương Nam",
  "Công ty TNHH Giải pháp Số Việt",
  "Chuỗi Phòng khám An Tâm",
  "Công ty CP Logistics Sao Mai",
] as const;

export const buildPartnerAutofillValues = (): PartnerFormValues => {
  const suffix = uniqueSuffix();

  return {
    name: `${getRandomItem(PARTNER_SAMPLE_NAMES)} ${suffix.slice(0, 2)}`,
    partnerType: getRandomItem(PARTNER_TYPE_PRESETS),
    status: PARTNER_STATUS.ACTIVE,
    representativeName: randomPersonName().fullName,
    email: randomEmail("partner.example.vn"),
    phone: randomPhoneNumber(),
    address: randomStreetAddress(),
    notes: "Đối tác mẫu tạo từ nút điền nhanh trên máy local.",
  };
};
