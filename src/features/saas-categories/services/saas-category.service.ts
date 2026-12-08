import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { ApiResponse, RequestOptions } from "@/shared/types/api.type";
import type {
  SaasBillingCycle,
  SaasCategoryListParams,
  SaasCategoryRecord,
  SaasCategoryWritePayload,
} from "../types/saas-category.type";

const normalizeCategory = (record: SaasCategoryRecord): SaasCategoryRecord => ({
  ...record,
  price: record.price ?? null,
  billingCycle: (record.billingCycle ?? "MONTHLY") as SaasBillingCycle,
  monthlyEquivalentPrice: record.monthlyEquivalentPrice ?? null,
  currency: record.currency ?? "VND",
  isCombo: Boolean(record.isCombo),
  products: record.products ?? [],
});

const mapList = (res: ApiResponse<SaasCategoryRecord[]>): ApiResponse<SaasCategoryRecord[]> =>
  res.result && res.data ? { ...res, data: res.data.map(normalizeCategory) } : res;

const mapOne = (res: ApiResponse<SaasCategoryRecord>): ApiResponse<SaasCategoryRecord> =>
  res.result && res.data ? { ...res, data: normalizeCategory(res.data) } : res;

export const getSaasCategoryList = async (
  params: SaasCategoryListParams,
  options?: RequestOptions,
) =>
  mapList(
    await callApi<SaasCategoryRecord[]>(ApiRouters.SAAS_CATEGORIES.ROOT, params, "get", options),
  );

export const getSaasCategoryById = async (id: string | number, options?: RequestOptions) =>
  mapOne(
    await callApi<SaasCategoryRecord>(
      ApiRouters.SAAS_CATEGORIES.DETAIL(id),
      undefined,
      "get",
      options,
    ),
  );

export const createSaasCategory = async (payload: SaasCategoryWritePayload) =>
  mapOne(await callApi<SaasCategoryRecord>(ApiRouters.SAAS_CATEGORIES.ROOT, payload, "post"));

export const updateSaasCategory = async (id: string | number, payload: SaasCategoryWritePayload) =>
  mapOne(await callApi<SaasCategoryRecord>(ApiRouters.SAAS_CATEGORIES.DETAIL(id), payload, "put"));

export const deleteSaasCategory = (id: string | number) =>
  callApi<null>(ApiRouters.SAAS_CATEGORIES.DETAIL(id), undefined, "delete");
