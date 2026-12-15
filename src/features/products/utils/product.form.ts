import { NONE_SELECT_VALUE, PRODUCT_STATUS } from "../constants/product.constants";
import type { ProductFormValues } from "../schemas/product.schema";
import type { ProductRecord, ProductUpsertPayload } from "../types/product.type";

export const PRODUCT_FORM_DEFAULTS: ProductFormValues = {
  code: "",
  name: "",
  status: PRODUCT_STATUS.ACTIVE,
  pricingModel: NONE_SELECT_VALUE,
  ownerUserId: NONE_SELECT_VALUE,
  demoUrl: "",
  description: "",
  industryIds: [],
  partnerIds: [],
};

export const toProductFormValues = (record: ProductRecord): ProductFormValues => ({
  code: record.code,
  name: record.name,
  status: record.status,
  pricingModel: record.pricingModel || NONE_SELECT_VALUE,
  ownerUserId: record.ownerUserId ? String(record.ownerUserId) : NONE_SELECT_VALUE,
  demoUrl: record.demoUrl ?? "",
  description: record.description ?? "",
  industryIds: (record.industries ?? []).map((industry) => industry.id),
  partnerIds: (record.partners ?? []).map((partner) => partner.partnerId),
});

export const toProductUpsertPayload = (
  values: ProductFormValues,
  options?: { includePartners?: boolean; includeCode?: boolean },
): ProductUpsertPayload => {
  const pricingTrimmed = values.pricingModel.trim();
  const pricingModel =
    !pricingTrimmed || pricingTrimmed === NONE_SELECT_VALUE ? null : pricingTrimmed;

  const ownerTrimmed = values.ownerUserId.trim();
  const ownerUserId =
    !ownerTrimmed || ownerTrimmed === NONE_SELECT_VALUE ? null : Number(ownerTrimmed);

  const demoTrimmed = values.demoUrl.trim();
  const descTrimmed = values.description.trim();

  const codeTrimmed = values.code.trim();

  return {
    ...(options?.includeCode && codeTrimmed ? { code: codeTrimmed } : {}),
    name: values.name.trim(),
    status: values.status.trim(),
    pricingModel,
    ownerUserId,
    demoUrl: demoTrimmed ? demoTrimmed : null,
    description: descTrimmed ? descTrimmed : null,
    industryIds: [...new Set(values.industryIds)],
    ...(options?.includePartners ? { partnerIds: [...new Set(values.partnerIds)] } : {}),
  };
};
