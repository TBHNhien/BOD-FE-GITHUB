export interface ProductRecord {
  id: number;
  code: string;
  name: string;
  description: string | null;
  status: string;
  pricingModel: string | null;
  ownerUserId: number | null;
  demoUrl: string | null;
  creatorId: number | null;
  createdAt: string | null;
  lastModifierId: number | null;
  lastModifiedAt: string | null;
}

export interface ProductListResult {
  items: ProductRecord[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ProductUpsertPayload {
  code: string;
  name: string;
  status: string;
  description: string | null;
  pricingModel: string | null;
  ownerUserId: number | null;
  demoUrl: string | null;
}

export interface ProductFilterParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  pricingModel?: string;
  ownerUserId?: number;
}

export interface ProductFilterDraft {
  status: string;
  pricingModel: string;
  ownerUserId: string;
}

export interface ProductOwnerOption {
  id: number;
  fullName: string;
  email: string;
  username: string;
}

export interface ProductOwnerOptionsResult {
  canListUsers: boolean;
  items: ProductOwnerOption[];
}
