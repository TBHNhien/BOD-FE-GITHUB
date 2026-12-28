import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, callBlob, unwrapApiResult } from "@/shared/api/handle-api";
import type { RequestOptions, ApiResponse } from "@/shared/types/api.type";
import { aopPlanSchema } from "../schemas/aop.schema";
import type { AopCatalog, AopCompany, AopDocument, AopSavedPlan } from "../types/aop.type";
import { readSavedAop, writeSavedAop } from "./aop-storage";

export const getAopCatalog = async (
  company: AopCompany,
  userId: string,
  options?: RequestOptions,
): Promise<AopCatalog> => {
  const catalog = unwrapApiResult(
    await callApi<AopCatalog>(ApiRouters.AOP.ROOT, { company, year: 2027 }, "get", options),
  );
  const saved = await readSavedAop(userId, company);
  if (saved) return { ...catalog, ...saved };
  const legacy = localStorage.getItem(`aop:v1:${userId}:${company}:2027`);
  if (!legacy) return catalog;
  const plan = aopPlanSchema.parse(JSON.parse(legacy));
  if (plan.company !== company) throw new Error("Đơn vị kế hoạch không hợp lệ.");
  return { ...catalog, plan };
};

export const saveAopPlan = async (
  userId: string,
  values: AopSavedPlan,
): Promise<ApiResponse<AopSavedPlan>> => {
  const data = { ...values, plan: { ...values.plan, updatedAt: new Date().toISOString() } };
  await writeSavedAop(userId, data);
  return { result: true, data, statusCode: 200, message: "OK" };
};

export const getAopDocumentFile = (document: AopDocument, options?: RequestOptions) => {
  if (document.file) return Promise.resolve(document.file);
  return callBlob(ApiRouters.AOP.FILE(document.id), options);
};
