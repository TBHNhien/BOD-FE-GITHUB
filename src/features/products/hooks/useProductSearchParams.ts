"use client";

import { useMemo } from "react";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";

export const productSearchParsers = {
  search: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
  status: parseAsString.withDefault(""),
  pricingModel: parseAsString.withDefault(""),
  ownerUserId: parseAsString.withDefault(""),
  industryId: parseAsString.withDefault(""),
};

export const useProductSearchParams = () => {
  const [params, setParams] = useQueryStates(productSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (params.status) count += 1;
    if (params.pricingModel) count += 1;
    if (params.ownerUserId) count += 1;
    if (params.industryId) count += 1;
    return count;
  }, [params.industryId, params.ownerUserId, params.pricingModel, params.status]);

  return {
    params,
    setParams,
    activeFilterCount,
  };
};
