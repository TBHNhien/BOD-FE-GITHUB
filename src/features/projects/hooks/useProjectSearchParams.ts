"use client";

import { useMemo } from "react";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { parseAsUrlDate } from "@/shared/utils/url-parsers";
import { vndStringToBillion } from "@/shared/utils/vnd-money";

const VIEW_MODES = ["table", "kanban"] as const;

export const projectSearchParsers = {
  q: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
  view: parseAsStringLiteral(VIEW_MODES).withDefault("table"),
  status: parseAsString.withDefault(""),
  schedule: parseAsString.withDefault(""),
  industry: parseAsString.withDefault(""),
  province: parseAsString.withDefault(""),
  manager: parseAsString.withDefault(""),
  from: parseAsUrlDate,
  to: parseAsUrlDate,
  minRevenue: parseAsString.withDefault(""),
  maxRevenue: parseAsString.withDefault(""),
};

const hasRevenue = (raw: string): boolean => {
  if (!raw) return false;
  return vndStringToBillion(raw) !== null;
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
    if (rawParams.schedule) count += 1;
    if (rawParams.industry) count += 1;
    if (rawParams.province) count += 1;
    if (rawParams.manager) count += 1;
    if (rawParams.from || rawParams.to) count += 1;
    if (hasRevenue(rawParams.minRevenue)) count += 1;
    if (hasRevenue(rawParams.maxRevenue)) count += 1;
    return count;
  }, [rawParams]);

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
