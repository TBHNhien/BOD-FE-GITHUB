import { queryOptions } from "@tanstack/react-query";
import { getAopCatalog, getAopReport, getAopDocuments } from "../services/aop.service";
export const aopKeys = {
  root: ["aop"] as const,
  catalog: (year: number, userId: string) => ["aop", userId, "plan", year] as const,
};
export const aopQueries = {
  catalog: (year: number, userId: string) =>
    queryOptions({
      queryKey: aopKeys.catalog(year, userId),
      queryFn: ({ signal }) => getAopCatalog(year, { signal }),
    }),
  report: (year: number, userId: string, month?: number) =>
    queryOptions({
      queryKey: ["aop", userId, "report", year, month ?? "year"],
      queryFn: ({ signal }) => getAopReport(year, month, { signal }),
    }),
  documents: (year: number, userId: string, month?: number) =>
    queryOptions({
      queryKey: ["aop", userId, "documents", year, month ?? "year"],
      queryFn: ({ signal }) => getAopDocuments(year, month, { signal }),
    }),
};
