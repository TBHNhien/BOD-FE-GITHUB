"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

export const roleSearchParsers = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const useRoleSearchParams = () => {
  const [params, setParams] = useQueryStates(roleSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  return { params, setParams, activeFilterCount: params.status ? 1 : 0 };
};
