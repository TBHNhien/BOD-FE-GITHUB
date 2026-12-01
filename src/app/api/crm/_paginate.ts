export interface BackendPaginated<T> {
  page?: number;
  size?: number;
  total?: number;
  totalPages?: number;
  items?: T[];
}

export interface NormalizedPaginated<T> {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  items: T[];
}

export const normalizeCrmPage = <T>(raw: BackendPaginated<T>): NormalizedPaginated<T> => ({
  page: raw.page ?? 1,
  pageSize: raw.size ?? 20,
  total: raw.total ?? 0,
  totalPages: raw.totalPages ?? 0,
  items: Array.isArray(raw.items) ? raw.items : [],
});

export const forwardQueryParams = (
  searchParams: URLSearchParams,
  allowedKeys: readonly string[],
): string => {
  const out = new URLSearchParams();
  for (const key of allowedKeys) {
    const val = searchParams.get(key)?.trim();
    if (val) out.set(key, val);
  }
  const qs = out.toString();
  return qs ? `?${qs}` : "";
};
