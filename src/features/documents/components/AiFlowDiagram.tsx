"use client";

import { useMemo, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Skeleton } from "@/shared/components";
import { parseFlowchart, type FlowGraph } from "../utils/ai-flowchart.utils";

const SourceOnly = ({ fallback }: { graph: FlowGraph; fallback: ReactNode }) => fallback;

/** Chỉ tải xyflow + dagre khi có sơ đồ; tải lỗi thì hiện mã gốc thay vì làm hỏng cả trang. */
const AiFlowCanvas = dynamic(
  () =>
    import("./AiFlowCanvas").then(
      (mod) => mod.AiFlowCanvas,
      () => SourceOnly,
    ),
  { ssr: false, loading: () => <Skeleton className="my-2 h-48 w-full rounded-2xl" /> },
);

/** Vẽ khối ```mermaid do AI sinh thành sơ đồ chỉ để xem. */
export const AiFlowDiagram = ({ code }: { code: string }) => {
  const graph = useMemo(() => parseFlowchart(code), [code]);

  // Sai cú pháp hoặc không phải flowchart: hiện mã gốc để người dùng vẫn đọc được.
  const source = (
    <pre className="border-border bg-muted text-foreground my-2 overflow-x-auto rounded-2xl border p-4 font-mono text-xs whitespace-pre-wrap">
      {code}
    </pre>
  );

  return graph ? <AiFlowCanvas graph={graph} fallback={source} /> : source;
};
