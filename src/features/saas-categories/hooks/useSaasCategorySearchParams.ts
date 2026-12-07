"use client";

import { parseAsString, useQueryStates } from "nuqs";

export const saasCategorySearchParsers = {
  q: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
};

export const useSaasCategorySearchParams = () => {
  const [params, setParams] = useQueryStates(saasCategorySearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  return { params, setParams, activeFilterCount: params.status ? 1 : 0 };
};

export const toCategoryIsActive = (value: string): boolean | undefined => {
  if (value === "active") return true;
  if (value === "inactive") return false;
  return undefined;
};
