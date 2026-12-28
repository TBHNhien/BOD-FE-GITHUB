import type { AopLookupsResponse } from "./aop-api.type";
import type { AopPlan } from "../schemas/aop.schema";
export type { AopPlan, AopMonth } from "../schemas/aop.schema";
export type { AopDocumentDto as AopDocument } from "./aop-api.type";
export interface AopCatalog {
  plan: AopPlan;
  lookups: AopLookupsResponse;
}
