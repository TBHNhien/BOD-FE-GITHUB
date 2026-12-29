import assert from "node:assert/strict";
import { test } from "node:test";
import { ActiveRunRunner } from "../src/app/api/ai/copilotkit/_active-run-runner.ts";

type RunRequest = Parameters<ActiveRunRunner["run"]>[0];

const deltas = (events: { type: string }[]) =>
  events.flatMap((event) => ("delta" in event ? [event.delta] : []));

/** Một lượt trả lời do test điều khiển: `write` phát thêm chữ, `finish` kết thúc lượt. */
const startRun = (threadId: string, ownerId: string) => {
  let emit: (event: unknown) => void = () => {};
  let finish = () => {};
  const agent = {
    agentId: "bod",
    messages: [],
    abortRun: () => finish(),
    runAgent: (_input: unknown, { onEvent }: { onEvent: (params: { event: unknown }) => void }) => {
      emit = (event) => onEvent({ event });
      emit({ type: "RUN_STARTED", threadId, runId: "r1" });
      emit({ type: "TEXT_MESSAGE_START", messageId: "m1", role: "assistant" });
      return new Promise<void>((resolve) => {
        finish = resolve;
      });
    },
  };
  const input = { threadId, runId: "r1", messages: [{ id: "q", role: "user", content: "Hỏi" }] };
  new ActiveRunRunner().run({ threadId, ownerId, agent, input } as unknown as RunRequest);
  return {
    write: (delta: string) => emit({ type: "TEXT_MESSAGE_CONTENT", messageId: "m1", delta }),
    finish: async () => {
      finish();
      await new Promise((resolve) => setTimeout(resolve, 10));
    },
  };
};

// BFF tạo runner mới cho mỗi request, nên người quay lại luôn dùng một runner khác.
const comeBack = (threadId: string, ownerId: string) => {
  const events: { type: string; input?: { messages?: { id: string }[] } }[] = [];
  let completed = false;
  new ActiveRunRunner().connect({ threadId, ownerId }).subscribe({
    next: (event) => events.push(event),
    complete: () => {
      completed = true;
    },
  });
  return { events, isCompleted: () => completed };
};

test("quay lại giữa chừng: nhận câu hỏi, phần đã viết, rồi phần viết tiếp", async () => {
  const run = startRun("t1", "1");
  run.write("a");
  const back = comeBack("t1", "1");
  run.write("b");
  assert.deepEqual(
    back.events[0].input?.messages?.map((message) => message.id),
    ["q"],
  );
  assert.deepEqual(deltas(back.events), ["a", "b"]);
  assert.equal(back.isCompleted(), false);
  await run.finish();
  assert.equal(back.isCompleted(), true);
});

test("lượt đã xong không phát lại, vì đã có trong lịch sử", async () => {
  const run = startRun("t2", "1");
  run.write("a");
  await run.finish();
  const back = comeBack("t2", "1");
  assert.deepEqual([back.events.length, back.isCompleted()], [0, true]);
});

test("người khác không xem được lượt đang chạy", async () => {
  const run = startRun("t3", "1");
  run.write("a");
  const other = comeBack("t3", "2");
  assert.deepEqual([other.events.length, other.isCompleted()], [0, true]);
  await run.finish();
});
