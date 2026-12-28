import { queryOptions } from "@tanstack/react-query";
import { getAopCatalog, getAopDocumentFile } from "../services/aop.service";
import type { AopCompany, AopDocument } from "../types/aop.type";
export const aopKeys = {
  catalog: (company: AopCompany, userId: string) => ["aop", "catalog", company, userId] as const,
};
export const aopQueries = {
  document: (document: AopDocument) =>
    queryOptions({
      queryKey: ["aop", "file", document.id, document.addedAt],
      queryFn: ({ signal }) => getAopDocumentFile(document, { signal }),
      gcTime: 0,
    }),
  catalog: (company: AopCompany, userId: string) =>
    queryOptions({
      queryKey: aopKeys.catalog(company, userId),
      queryFn: ({ signal }) => getAopCatalog(company, userId, { signal }),
      staleTime: 0,
      refetchOnWindowFocus: true,
    }),
};
