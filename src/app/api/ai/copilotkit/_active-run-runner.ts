import { InMemoryAgentRunner } from "@copilotkit/runtime/v2";

type RunRequest = Parameters<InMemoryAgentRunner["run"]>[0];
type ConnectRequest = Parameters<InMemoryAgentRunner["connect"]>[0];
type RunEvents = ReturnType<InMemoryAgentRunner["run"]>;

/** Không có lượt nào mang id này, nên `connect` tới nó kết thúc ngay mà không phát gì. */
const NO_THREAD: ConnectRequest = { threadId: "" };

const activeRuns = new Map<string, { ownerId: string | undefined; events: RunEvents }>();

/**
 * Lượt trả lời vẫn chạy tiếp khi trình duyệt rời trang. `connect` chỉ phát lại lượt đang chạy của đúng người hỏi, từ đầu
 * lượt rồi nối tiếp. Lượt đã xong nằm trong lịch sử của `bod-api`; phát lại cả ở đây thì màn hình hiện hai lần.
 */
export class ActiveRunRunner extends InMemoryAgentRunner {
  override run(request: RunRequest): RunEvents {
    const { threadId, ownerId } = request;
    const events = super.run(request);
    const active = { ownerId, events };
    activeRuns.set(threadId, active);
    events.subscribe({
      complete: () => {
        if (activeRuns.get(threadId) === active) activeRuns.delete(threadId);
      },
    });
    return events;
  }

  override connect({ threadId, ownerId }: ConnectRequest): RunEvents {
    const active = activeRuns.get(threadId);
    return active && active.ownerId === ownerId ? active.events : super.connect(NO_THREAD);
  }
}
