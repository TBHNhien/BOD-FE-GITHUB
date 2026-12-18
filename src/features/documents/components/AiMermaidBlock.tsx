"use client";

import { useEffect, useId, useState } from "react";

type RenderState = { status: "loading" } | { status: "ready"; svg: string } | { status: "error" };

/** Vẽ khối ```mermaid do AI sinh. `securityLevel: "strict"` vì nội dung đến từ model. */
export const AiMermaidBlock = ({ code }: { code: string }) => {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [state, setState] = useState<RenderState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "neutral" });
        const { svg } = await mermaid.render(id, code);
        if (!cancelled) setState({ status: "ready", svg });
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (state.status === "ready") {
    return (
      <div
        className="border-border bg-card my-2 overflow-x-auto rounded-2xl border p-4"
        dangerouslySetInnerHTML={{ __html: state.svg }}
      />
    );
  }

  // Lỗi cú pháp hoặc đang tải: hiện lại mã gốc để người dùng vẫn đọc được.
  return (
    <pre className="border-border bg-muted text-foreground my-2 overflow-x-auto rounded-2xl border p-4 font-mono text-xs whitespace-pre-wrap">
      {code}
    </pre>
  );
};
