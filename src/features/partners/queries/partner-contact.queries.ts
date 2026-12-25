import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getCompanyContacts } from "../services/partner-contact.service";
import type { CompanyContactScope } from "../types/partner-contact.type";

export const companyContactKeys = {
  all: ["company-contacts"] as const,
  list: (scope: CompanyContactScope, companyId: number) =>
    ["company-contacts", scope, companyId] as const,
};

export const companyContactQueries = {
  list: (scope: CompanyContactScope, companyId: number) =>
    queryOptions({
      queryKey: companyContactKeys.list(scope, companyId),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getCompanyContacts(scope, companyId, { signal })),
    }),
};

/** Cùng danh bạ ở hai module; xóa mềm còn gỡ người này khỏi mọi dự án. */
export const invalidateCompanyContacts = (queryClient: QueryClient) =>
  queryClient.invalidateQueries({
    predicate: (query) =>
      ["company-contacts", "partners", "crm", "projects", "project-base"].includes(
        String(query.queryKey[0]),
      ),
  });
