import assert from "node:assert/strict";
import test from "node:test";

const BASE_URL = process.env.SMOKE_BASE_URL ?? "http://127.0.0.1:3008";

test("redirects unauthenticated root / to /login via proxy.ts", async () => {
  const res = await fetch(`${BASE_URL}/`, { redirect: "manual" });
  assert.equal(res.status, 307);
  const location = res.headers.get("location") ?? "";
  assert.ok(location.includes("/login"), `Expected redirect to /login, got ${location}`);
});

test("renders /login page HTML and links CSS assets", async () => {
  const res = await fetch(`${BASE_URL}/login`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.ok(html.includes("Mebisoft"), "Expected Mebisoft brand in login HTML");
  assert.ok(html.includes("/_next/static/"), "Expected Next.js static assets in HTML");
});

test("serves /api/mock/dashboard envelope cleanly", async () => {
  const res = await fetch(`${BASE_URL}/api/mock/dashboard?period=year`);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.result, true);
  assert.equal(json.statusCode, 200);
  assert.ok(json.data?.kpis?.activeProjects?.value > 0);
});
