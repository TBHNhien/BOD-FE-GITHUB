"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

export const userSearchParsers = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
  roleId: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const useUserSearchParams = () => {
  const [params, setParams] = useQueryStates(userSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  const activeFilterCount = [params.status, params.roleId].filter(Boolean).length;
  return { params, setParams, activeFilterCount };
};
