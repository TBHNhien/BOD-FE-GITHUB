"use client";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";
const TABS = ["expenses", "revenue"] as const;
const VIEWS = ["year", "month"] as const;
export const useAopParams = () =>
  useQueryStates(
    {
      year: parseAsInteger.withDefault(2027),
      view: parseAsStringLiteral(VIEWS).withDefault("year"),
      month: parseAsInteger.withDefault(1),
      tab: parseAsStringLiteral(TABS).withDefault("expenses"),
    },
    { history: "replace", clearOnDefault: true },
  );
