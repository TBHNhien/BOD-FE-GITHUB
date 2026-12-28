import type { AopPlan } from "../schemas/aop.schema";
export type { AopPlan, AopMonth } from "../schemas/aop.schema";
export type AopCompany = "mebisoft";
export type AopCategoryKey = "salary" | "operations" | "infrastructure" | "commission" | "other";
export type AopDocumentGroup = "plan" | "quotation" | "voucher" | "other";
export interface AopPrice {
  id: string;
  name: string;
  unit: string;
  unitPrice: number;
  company: AopCompany;
}
export interface AopDocument {
  id: string;
  group: AopDocumentGroup;
  fileName: string;
  contentType: string;
  size: number;
  addedAt: string;
  file?: Blob;
}
export interface AopCatalog {
  prices: AopPrice[];
  plan: AopPlan;
  documents: AopDocument[];
}
export interface AopSavedPlan {
  plan: AopPlan;
  documents: AopDocument[];
}
