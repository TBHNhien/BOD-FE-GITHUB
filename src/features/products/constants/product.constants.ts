export const NONE_SELECT_VALUE = "__none__";

export const PRODUCT_STATUS = {
  ACTIVE: "Active",
  DEVELOPMENT: "Development",
  BETA: "Beta",
  INACTIVE: "Inactive",
} as const;

export type KnownProductStatus = (typeof PRODUCT_STATUS)[keyof typeof PRODUCT_STATUS];

export const PRODUCT_STATUS_PRESETS: readonly KnownProductStatus[] = [
  PRODUCT_STATUS.ACTIVE,
  PRODUCT_STATUS.DEVELOPMENT,
  PRODUCT_STATUS.BETA,
  PRODUCT_STATUS.INACTIVE,
];

export const PRODUCT_PRICING_MODEL = {
  SUBSCRIPTION: "Subscription",
  USAGE_BASED: "UsageBased",
  LICENSE: "License",
  FREEMIUM: "Freemium",
  ENTERPRISE: "Enterprise",
} as const;

export type KnownPricingModel = (typeof PRODUCT_PRICING_MODEL)[keyof typeof PRODUCT_PRICING_MODEL];

export const PRODUCT_PRICING_MODEL_PRESETS: readonly KnownPricingModel[] = [
  PRODUCT_PRICING_MODEL.SUBSCRIPTION,
  PRODUCT_PRICING_MODEL.USAGE_BASED,
  PRODUCT_PRICING_MODEL.LICENSE,
  PRODUCT_PRICING_MODEL.FREEMIUM,
  PRODUCT_PRICING_MODEL.ENTERPRISE,
];
