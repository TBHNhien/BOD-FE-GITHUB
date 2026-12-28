import { extractServerFieldErrors } from "@/shared/api/errors";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, callBlob, unwrapApiResult } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { AopCatalog, AopPlan, AopDocument } from "../types/aop.type";
import type { AopPlanResponse, AopLookupsResponse, AopReportResponse } from "../types/aop-api.type";
import { fromApiPlan, toApiPlan, aopValidationField } from "../utils/aop-adapter";

export const getAopCatalog = async (
  year: number,
  options?: RequestOptions,
): Promise<AopCatalog> => {
  const [plan, lookups] = await Promise.all([
    callApi<AopPlanResponse>(ApiRouters.AOP.PLAN, { year }, "get", options).then(unwrapApiResult),
    callApi<AopLookupsResponse>(ApiRouters.AOP.LOOKUPS, { year }, "get", options).then(
      unwrapApiResult,
    ),
  ]);
  const values = fromApiPlan(plan);
  for (const month of values.months) {
    for (const category of lookups.expenseCategories) month.expenses[String(category.id)] ??= "";
  }
  return { plan: values, lookups };
};
export const saveAopPlan = async (plan: AopPlan) => {
  const payload = toApiPlan(plan);
  const response = await callApi<AopPlanResponse>(ApiRouters.AOP.SAVE(plan.year), payload, "put");
  return {
    ...response,
    errors: extractServerFieldErrors(response.errors).map((error) => ({
      ...error,
      field: aopValidationField(error.field, payload),
    })),
    data: response.result ? fromApiPlan(response.data) : null,
  };
};
export const getAopReport = async (year: number, month?: number, options?: RequestOptions) =>
  unwrapApiResult(
    await callApi<AopReportResponse>(
      ApiRouters.AOP.REPORT,
      {
        year,
        period: month === undefined ? "year" : "month",
        ...(month === undefined ? {} : { month }),
      },
      "get",
      options,
    ),
  );
export const getAopDocuments = async (year: number, month?: number, options?: RequestOptions) =>
  unwrapApiResult(
    await callApi<AopDocument[]>(ApiRouters.AOP.DOCUMENTS(year), { month }, "get", options),
  );
export const getAopDocumentFile = (year: number, document: AopDocument, options?: RequestOptions) =>
  callBlob(ApiRouters.AOP.FILE(year, document.fileId), options);
export const stageAopFile = async (
  year: number,
  month: number,
  file: File,
  operationId: string,
) => {
  const body = new FormData();
  body.append("operationId", operationId);
  body.append("files", file, file.name);
  return unwrapApiResult(
    await callApi<{ files: { id: number }[] }>(ApiRouters.AOP.UPLOAD(year, month), body, "post"),
  );
};
export const attachAopDocument = async (
  year: number,
  month: number,
  fileId: number,
  displayName: string,
) =>
  unwrapApiResult(
    await callApi<AopDocument>(
      ApiRouters.AOP.MONTH_DOCUMENTS(year, month),
      { fileId, group: "other", displayName },
      "post",
    ),
  );
export const updateAopDocument = async (
  year: number,
  id: number,
  payload: { displayName: string; fileId?: number },
) =>
  unwrapApiResult(await callApi<AopDocument>(ApiRouters.AOP.DOCUMENT(year, id), payload, "patch"));
export const deleteAopDocument = async (year: number, id: number) =>
  unwrapApiResult(await callApi<unknown>(ApiRouters.AOP.DOCUMENT(year, id), undefined, "delete"));
