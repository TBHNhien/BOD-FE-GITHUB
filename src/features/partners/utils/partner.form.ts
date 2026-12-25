import { PARTNER_STATUS, PARTNER_TYPE } from "../constants/partner.constants";
import type { PartnerFormValues } from "../schemas/partner.schema";
import type { PartnerDetail, PartnerUpsertPayload } from "../types/partner.type";

export const PARTNER_FORM_DEFAULTS: PartnerFormValues = {
  name: "",
  partnerType: PARTNER_TYPE.CUSTOMER,
  status: PARTNER_STATUS.ACTIVE,
  representativeName: "",
  email: "",
  phone: "",
  address: "",
  notes: "",
};

export const toPartnerFormValues = (record: PartnerDetail): PartnerFormValues => ({
  name: record.name,
  partnerType: record.partnerType,
  status: record.status,
  representativeName: record.representativeName ?? "",
  email: record.email ?? "",
  phone: record.phone ?? "",
  address: record.address ?? "",
  notes: record.notes ?? "",
});

const toNullable = (value: string): string | null => {
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
};

/**
 * PUT thay toàn bộ trường mutable — trống gửi `null`.
 * `code` do BE sinh / bất biến — không có trên form, không gửi lên.
 */
export const toPartnerUpsertPayload = (values: PartnerFormValues): PartnerUpsertPayload => ({
  name: values.name.trim(),
  partnerType: values.partnerType.trim(),
  status: values.status.trim(),
  representativeName: toNullable(values.representativeName),
  email: toNullable(values.email),
  phone: toNullable(values.phone),
  address: toNullable(values.address),
  notes: toNullable(values.notes),
});
