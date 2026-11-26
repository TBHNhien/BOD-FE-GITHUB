import type { PaginatedData } from "@/shared/types/api.type";

export interface BackendPage<T> {
  page?: number;
  size?: number;
  total?: number;
  totalPages?: number;
  items?: T[];
}

export const toPaginatedData = <T>(raw: BackendPage<T> | null): PaginatedData<T> => ({
  items: Array.isArray(raw?.items) ? raw.items : [],
  page: raw?.page ?? 1,
  pageSize: raw?.size ?? 10,
  total: raw?.total ?? 0,
});
