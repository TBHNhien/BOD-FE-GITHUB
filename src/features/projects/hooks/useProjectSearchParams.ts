"use client";

import { useMemo } from "react";
import {
  parseAsFloat,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs";
import { parseAsUrlDate } from "@/shared/utils/url-parsers";

const VIEW_MODES = ["table", "kanban"] as const;

export const projectSearchParsers = {
  q: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
  view: parseAsStringLiteral(VIEW_MODES).withDefault("table"),
  status: parseAsString.withDefault(""),
  businessUnit: parseAsString.withDefault(""),
  domain: parseAsString.withDefault(""),
  minValue: parseAsFloat.withDefault(0),
  from: parseAsUrlDate,
  to: parseAsUrlDate,
};

export const useProjectSearchParams = () => {
  const [rawParams, setParams] = useQueryStates(projectSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const normalizedRange = useMemo(() => {
    if (rawParams.from && rawParams.to && rawParams.from > rawParams.to) {
      return { from: rawParams.to, to: rawParams.from };
    }
    return { from: rawParams.from ?? undefined, to: rawParams.to ?? undefined };
  }, [rawParams.from, rawParams.to]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (rawParams.status) count += 1;
    if (rawParams.businessUnit) count += 1;
    if (rawParams.domain) count += 1;
    if (rawParams.minValue > 0) count += 1;
    if (rawParams.from || rawParams.to) count += 1;
    return count;
  }, [
    rawParams.businessUnit,
    rawParams.domain,
    rawParams.from,
    rawParams.minValue,
    rawParams.status,
    rawParams.to,
  ]);

  return {
    params: {
      ...rawParams,
      from: normalizedRange.from,
      to: normalizedRange.to,
    },
    setParams,
    activeFilterCount,
  };
};
