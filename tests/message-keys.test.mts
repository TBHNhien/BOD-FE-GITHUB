import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { createTranslator } from "next-intl";

const load = (name: string) => JSON.parse(readFileSync(`src/messages/${name}.json`, "utf8"));
const lookup = (tree: unknown, key: string) =>
  key.split(".").reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], tree);

test("mọi khoá validation.* / labels.* trong code đều có ở vi, en, zh", () => {
  const used = new Set<string>();
  for (const file of readdirSync("src", { recursive: true, encoding: "utf8" })) {
    if (!/\.tsx?$/.test(file)) continue;
    const source = readFileSync(join("src", file), "utf8");
    for (const match of source.matchAll(/"((?:validation|labels)(?:\.\w+){2,})"/g))
      used.add(match[1]!);
  }
  assert.ok(used.size > 0);
  for (const locale of ["vi", "en", "zh"]) {
    const messages = load(locale);
    const missing = [...used].filter((key) => typeof lookup(messages, key) !== "string");
    assert.deepEqual(missing, [], `${locale}.json thiếu khoá`);
  }
});

test("mọi câu dịch được bằng next-intl, không lỗi cú pháp ICU", () => {
  for (const locale of ["vi", "en", "zh"]) {
    const { validation, labels, dataLabels } = load(locale);
    const errors: string[] = [];
    const t = createTranslator({
      locale,
      messages: { validation, labels, dataLabels },
      onError: (error) => errors.push(error.message),
      getMessageFallback: () => "",
    }) as unknown as (key: string, values: Record<string, string | number>) => string;
    const walk = (node: object, path: string) => {
      for (const [name, value] of Object.entries(node)) {
        const key = path ? `${path}.${name}` : name;
        if (typeof value === "object") walk(value, key);
        else
          t(key, { label: "L", max: 1, min: 0, types: "T", year: "2026", name: "N", status: 500 });
      }
    };
    walk({ validation, labels, dataLabels }, "");
    assert.deepEqual(errors, [], locale);
  }
});
