"use client";

import { parseAsString, useQueryStates } from "nuqs";

export const industrySearchParsers = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
};

export const useIndustrySearchParams = () => {
  const [params, setParams] = useQueryStates(industrySearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  return { params, setParams, activeFilterCount: params.status ? 1 : 0 };
};
