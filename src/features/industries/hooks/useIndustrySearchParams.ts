"use client";

import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

export const industrySearchParsers = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const useIndustrySearchParams = () => {
  const [params, setParams] = useQueryStates(industrySearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  return { params, setParams, activeFilterCount: params.status ? 1 : 0 };
};
