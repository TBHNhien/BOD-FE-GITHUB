import type { StatusTone } from "@/shared/components";
import {
  isKnownPartnerStatus,
  isKnownPartnerType,
  type KnownPartnerStatus,
  type KnownPartnerType,
} from "../constants/partner.constants";

const STATUS_TONE: Record<KnownPartnerStatus, StatusTone> = {
  ACTIVE: "success",
  PROSPECT: "info",
  INACTIVE: "neutral",
};

export const resolvePartnerStatusTone = (status: string): StatusTone =>
  isKnownPartnerStatus(status) ? STATUS_TONE[status] : "neutral";

export type PartnerTypeTranslator = (value: KnownPartnerType) => string;
export type PartnerStatusTranslator = (value: KnownPartnerStatus) => string;

/** Giá trị BE lưu ngoài danh sách gợi ý thì hiển thị nguyên văn. */
export const resolvePartnerTypeLabel = (value: string, t: PartnerTypeTranslator): string =>
  isKnownPartnerType(value) ? t(value) : value;

export const resolvePartnerStatusLabel = (value: string, t: PartnerStatusTranslator): string =>
  isKnownPartnerStatus(value) ? t(value) : value;
