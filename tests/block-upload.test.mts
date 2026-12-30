import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { uploadInBlocks } from "../src/features/documents/utils/block-upload.utils.ts";

const MB = 1024 * 1024;
const URL_SAS = "https://kho.test/c/b?sig=x";
const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

/** Kho giả: giữ block và ghép lại theo danh sách như Azure. */
const fakeStore = (statusOf: (block: number, attempt: number) => number) => {
  const blocks = new Map<string, Blob>();
  const attempts = new Map<string, number>();
  const store = { attempts, running: 0, peak: 0, saved: null as Blob | null };
  globalThis.fetch = (async (input: string, init: RequestInit) => {
    const query = new URL(input).searchParams;
    // CORS của kho không cho header lạ: thêm vào là hỏng trên web thật.
    assert.equal(init.headers, undefined);
    assert.equal(query.get("sig"), "x");
    if (query.get("comp") === "blocklist") {
      const ids = [...String(init.body).matchAll(/<Latest>(.+?)<\/Latest>/g)].map((m) => m[1]);
      store.saved = new Blob(ids.map((id) => blocks.get(id)!));
      return new Response(null, { status: 201 });
    }
    const id = query.get("blockid")!;
    const attempt = (attempts.get(id) ?? 0) + 1;
    attempts.set(id, attempt);
    store.running += 1;
    store.peak = Math.max(store.peak, store.running);
    await new Promise((resolve) => setTimeout(resolve, 5));
    store.running -= 1;
    const status = statusOf(Number(atob(id)), attempt);
    if (status === 0) throw new TypeError("Failed to fetch");
    if (status === 201) blocks.set(id, init.body as Blob);
    return new Response(null, { status });
  }) as typeof fetch;
  return store;
};

const bytes = new Uint8Array(25 * MB + 7).map((_, i) => (i * 31 + (i >> 16)) % 251);

test("ghép lại đúng nguyên file, chỉ gửi lại block lỗi, tối đa 4 block cùng lúc", async () => {
  const store = fakeStore((block, attempt) => {
    if (block === 2 && attempt === 1) return 0;
    if (block === 5 && attempt <= 2) return 503;
    return 201;
  });
  const percents: number[] = [];
  const status = await uploadInBlocks(
    URL_SAS,
    new Blob([bytes]),
    { onProgress: (percent) => percents.push(percent) },
    [1, 1],
  );
  assert.equal(status, 201);
  assert.equal(store.peak, 4);
  assert.deepEqual(
    [...store.attempts].sort(([a], [b]) => Number(atob(a)) - Number(atob(b))).map(([, n]) => n),
    [1, 1, 2, 1, 1, 3, 1],
  );
  assert.ok(Buffer.from(await store.saved!.arrayBuffer()).equals(Buffer.from(bytes)));
  assert.equal(percents.at(-1), 100);
  assert.deepEqual(
    percents,
    [...percents].sort((a, b) => a - b),
  );
});

test("link hết hạn (403) thì dừng ngay, không gửi lại, không ghép file", async () => {
  const store = fakeStore(() => 403);
  assert.equal(await uploadInBlocks(URL_SAS, new Blob([bytes]), {}, [1, 1]), 403);
  assert.equal(store.attempts.size, 4);
  assert.equal(store.saved, null);
});

test("người dùng đóng form thì dừng, không ghép file", async () => {
  const controller = new AbortController();
  const store = fakeStore(() => 201);
  const status = await uploadInBlocks(URL_SAS, new Blob([bytes]), {
    signal: controller.signal,
    onProgress: () => controller.abort(),
  });
  assert.equal(status, 0);
  assert.equal(store.saved, null);
});
