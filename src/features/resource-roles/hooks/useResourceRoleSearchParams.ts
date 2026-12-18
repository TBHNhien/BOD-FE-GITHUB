"use client";

import { parseAsString, useQueryStates } from "nuqs";

export const resourceRoleSearchParsers = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
};

export const useResourceRoleSearchParams = () => {
  const [params, setParams] = useQueryStates(resourceRoleSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  return { params, setParams, activeFilterCount: params.status ? 1 : 0 };
};
