import { getRandomItem, getRandomSubset, uniqueSuffix } from "@/shared/utils/autofill.utils";
import {
  NONE_SELECT_VALUE,
  PRODUCT_PRICING_MODEL_PRESETS,
  PRODUCT_STATUS_PRESETS,
} from "../constants/product.constants";
import type { ProductFormValues } from "../schemas/product.schema";

const PRODUCT_SAMPLE_NAMES = [
  "MebiCRM Đa Ngành",
  "MebiCDP 360",
  "MebiHR & OKR Cloud",
  "MebiOS Voice Concierge",
  "MebiSign Hợp Đồng Số",
  "MebiWMS Chuỗi Cung Ứng",
] as const;

const PRODUCT_SAMPLE_DESCRIPTIONS = [
  "Nền tảng MebiOS đa tenant chuẩn hoá quy trình quản trị khách hàng và tự động hoá chăm sóc theo thời gian thực.",
  "Giải pháp đóng gói sẵn sàng triển khai nhanh cho doanh nghiệp vừa và lớn, tích hợp sẵn MebiOS AI Agent.",
  "Hệ thống quản trị vận hành tập trung giúp Ban điều hành theo dõi hiệu suất và tối ưu chi phí triển khai.",
] as const;

export const buildProductAutofillValues = (
  availableOwnerIds: number[] = [],
  availableIndustryIds: number[] = [],
  availablePartnerIds: number[] = [],
): ProductFormValues => {
  const suffix = uniqueSuffix();
  const baseName = getRandomItem(PRODUCT_SAMPLE_NAMES);
  const pickedOwner =
    availableOwnerIds.length > 0 ? String(getRandomItem(availableOwnerIds)) : NONE_SELECT_VALUE;

  return {
    code: "",
    name: `${baseName} ${suffix.slice(0, 2)}`,
    status: getRandomItem(PRODUCT_STATUS_PRESETS),
    pricingModel: getRandomItem(PRODUCT_PRICING_MODEL_PRESETS),
    ownerUserId: pickedOwner,
    demoUrl: `https://demo.mebisoft.vn/${suffix.toLowerCase()}`,
    description: getRandomItem(PRODUCT_SAMPLE_DESCRIPTIONS),
    industryIds: getRandomSubset(availableIndustryIds, 2),
    partnerIds: getRandomSubset(availablePartnerIds, 2),
  };
};

export const buildProductDocumentAutofillValues = () => ({
  type: "INTRODUCTION" as const,
  displayName: `Giới thiệu MebiOS ${uniqueSuffix()}`,
  documentDate: "",
  notes: getRandomItem(PRODUCT_SAMPLE_DESCRIPTIONS),
  allowAiRead: true,
});
