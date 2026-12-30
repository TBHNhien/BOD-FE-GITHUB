/** 4 MB/block, 4 block cùng lúc: mức BE đề nghị. Azure nhận tối đa 50.000 block mỗi file. */
const BLOCK_BYTES = 4 * 1024 * 1024;
const BLOCK_CONCURRENCY = 4;
/** Chờ trước mỗi lần gửi lại một block; tổng ~37 giây, đủ qua một lần chớp mạng. */
const RETRY_DELAYS_MS = [2_000, 5_000, 10_000, 20_000];
/** Block bị treo thì bỏ và gửi lại, thay vì đứng mãi. */
const REQUEST_TIMEOUT_MS = 5 * 60_000;

export interface FileUploadOptions {
  signal?: AbortSignal;
  /** Phần trăm đã gửi, 0–100. */
  onProgress?: (percent: number) => void;
}

/** Chạy `worker` cho mọi phần tử, tối đa `limit` cái cùng lúc. */
export const runPool = async <T>(
  items: readonly T[],
  limit: number,
  worker: (item: T, index: number) => Promise<void>,
): Promise<void> => {
  const entries = items.entries();
  await Promise.all(
    Array.from({ length: limit }, async () => {
      for (const [index, item] of entries) await worker(item, index);
    }),
  );
};

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    if (signal.aborted) return resolve();
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });

const isTemporary = (status: number) =>
  status === 0 || status === 408 || status === 429 || status >= 500;

/** PUT có gửi lại khi lỗi tạm thời. Trả mã HTTP; 0 = không có câu trả lời. */
const putWithRetry = async (
  url: string,
  body: Blob | string,
  signal: AbortSignal,
  delays: readonly number[],
): Promise<number> => {
  for (let attempt = 0; ; attempt += 1) {
    // Dùng `fetch` trần: `httpClient` gắn thêm header và giới hạn 30 giây, kho lưu trữ không nhận.
    const status = await fetch(url, {
      method: "PUT",
      body,
      signal: AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)]),
    }).then(
      (response) => response.status,
      () => 0,
    );
    if (signal.aborted || !isTemporary(status) || attempt >= delays.length) return status;
    await wait(delays[attempt], signal);
  }
};

/**
 * Gửi file thẳng lên Azure Blob theo từng block (Put Block → Put Block List): block nào lỗi chỉ gửi lại block đó.
 * Gọi REST trực tiếp vì chỉ cần 2 lệnh, không đáng thêm `@azure/storage-blob`.
 * Không gửi header `x-ms-*`: CORS của kho chỉ cho `content-type`, `x-ms-blob-type`; BE tự đặt loại file khi tải xuống.
 * Trả mã HTTP cuối cùng.
 */
export const uploadInBlocks = async (
  uploadUrl: string,
  file: Blob,
  { signal, onProgress }: FileUploadOptions = {},
  delays: readonly number[] = RETRY_DELAYS_MS,
): Promise<number> => {
  const stop = new AbortController();
  const active = signal ? AbortSignal.any([signal, stop.signal]) : stop.signal;
  // Azure bắt buộc mã block là base64 và dài bằng nhau.
  const blockIds = Array.from({ length: Math.ceil(file.size / BLOCK_BYTES) }, (_, index) =>
    btoa(String(index).padStart(6, "0")),
  );
  let sentBytes = 0;
  let failedStatus: number | null = null;

  await runPool(blockIds, BLOCK_CONCURRENCY, async (blockId, index) => {
    if (active.aborted) return;
    const block = file.slice(index * BLOCK_BYTES, (index + 1) * BLOCK_BYTES);
    const url = `${uploadUrl}&comp=block&blockid=${encodeURIComponent(blockId)}`;
    const status = await putWithRetry(url, block, active, delays);
    if (status >= 200 && status < 300) {
      sentBytes += block.size;
      onProgress?.(Math.floor((sentBytes / file.size) * 100));
      return;
    }
    // Một block hỏng hẳn thì file không ghép được: dừng các block còn lại.
    failedStatus ??= status;
    stop.abort();
  });
  if (failedStatus !== null) return failedStatus;
  if (active.aborted) return 0;

  const latest = blockIds.map((id) => `<Latest>${id}</Latest>`).join("");
  return putWithRetry(
    `${uploadUrl}&comp=blocklist`,
    `<?xml version="1.0" encoding="utf-8"?><BlockList>${latest}</BlockList>`,
    active,
    delays,
  );
};
