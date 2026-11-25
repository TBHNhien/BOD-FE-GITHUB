"use client";

import { useMemo } from "react";
import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import { parseAsUrlDate } from "@/shared/utils/url-parsers";
import { AUDIT_LOG_CATEGORIES, AUDIT_LOG_SORT_DIRECTIONS } from "../constants/audit-log.constants";
import { splitCsv } from "../utils/audit-log.display";

export const auditLogSearchParsers = {
  q: parseAsString.withDefault(""),
  category: parseAsStringLiteral(AUDIT_LOG_CATEGORIES).withDefault("all"),
  actions: parseAsString.withDefault(""),
  entityTables: parseAsString.withDefault(""),
  entityId: parseAsString.withDefault(""),
  fieldName: parseAsString.withDefault(""),
  creatorId: parseAsString.withDefault(""),
  changeSetId: parseAsString.withDefault(""),
  ipAddress: parseAsString.withDefault(""),
  from: parseAsUrlDate,
  to: parseAsUrlDate,
  sortDir: parseAsStringLiteral(AUDIT_LOG_SORT_DIRECTIONS).withDefault("desc"),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

export const useAuditLogSearchParams = () => {
  const [rawParams, setParams] = useQueryStates(auditLogSearchParsers, {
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
    if (rawParams.category !== "all") count += 1;
    if (rawParams.actions) count += 1;
    if (rawParams.entityTables) count += 1;
    if (rawParams.entityId) count += 1;
    if (rawParams.fieldName) count += 1;
    if (rawParams.creatorId) count += 1;
    if (rawParams.changeSetId) count += 1;
    if (rawParams.ipAddress) count += 1;
    if (rawParams.from || rawParams.to) count += 1;
    if (rawParams.sortDir !== "desc") count += 1;
    return count;
  }, [rawParams]);

  return {
    params: {
      ...rawParams,
      from: normalizedRange.from,
      to: normalizedRange.to,
      actionList: splitCsv(rawParams.actions),
      entityTableList: splitCsv(rawParams.entityTables),
    },
    setParams,
    activeFilterCount,
  };
};
