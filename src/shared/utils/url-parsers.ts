import { createParser } from "nuqs";
import { fromUrlDate, toUrlDate } from "./date.utils";

export const parseAsUrlDate = createParser<string>({
  parse: (queryValue) => fromUrlDate(queryValue),
  serialize: (value) => toUrlDate(value) ?? "",
});
