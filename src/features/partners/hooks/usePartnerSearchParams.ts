"use client";

import { useMemo } from "react";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  DEFAULT_PARTNER_SORT_BY,
  DEFAULT_PARTNER_SORT_DIR,
  PARTNER_SORT_FIELDS,
  SORT_DIRECTIONS,
} from "../constants/partner.constants";

export const partnerSearchParsers = {
  q: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
  partnerType: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
  productId: parseAsString.withDefault(""),
  projectId: parseAsString.withDefault(""),
  sortBy: parseAsStringLiteral(PARTNER_SORT_FIELDS).withDefault(DEFAULT_PARTNER_SORT_BY),
  sortDir: parseAsStringLiteral(SORT_DIRECTIONS).withDefault(DEFAULT_PARTNER_SORT_DIR),
};

export const usePartnerSearchParams = () => {
  const [params, setParams] = useQueryStates(partnerSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const activeFilterCount = useMemo(
    () =>
      [params.partnerType, params.status, params.productId, params.projectId].filter(Boolean)
        .length,
    [params.partnerType, params.productId, params.projectId, params.status],
  );

  return { params, setParams, activeFilterCount };
};
