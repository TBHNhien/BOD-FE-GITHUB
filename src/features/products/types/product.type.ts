export interface SaasProductItem {
  id: string;
  code: string;
  name: string;
  category: string;
  layer: "Common Layer" | "Application Layer";
  stage: "Commercial" | "Trial" | "Demo";
  customers: number;
  arrBillion: number;
  growthPercent: number;
  summary: string;
}

export interface ProductFilterParams {
  q?: string;
  layer?: string;
}
