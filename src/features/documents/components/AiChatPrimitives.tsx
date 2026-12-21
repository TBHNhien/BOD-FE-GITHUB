"use client";

import type { ReactNode } from "react";
import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { AppButton } from "@/shared/components";
import { AI_FILE_MARKER_RE } from "@/shared/config/ai-agent";
import { AiMermaidBlock } from "./AiMermaidBlock";

const MERMAID_FENCE_RE = /```mermaid[ \t]*\r?\n([\s\S]*?)```/g;

const BoldText = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i} className="text-foreground font-semibold">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

const downloadAiFile = (attachmentId: string, fileName: string) => {
  const link = document.createElement("a");
  link.href = ApiRouters.AI_CHAT.FILE(attachmentId);
  link.download = fileName;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
};

/**
 * Renders `**bold**` from an AI reply and turns `[file: name · attachment att_<uuid>]`
 * into a download button; everything else stays plain text (React escapes it).
 */
export const AiInlineBold = ({ text }: { text: string }) => {
  // Chỉ bắt khối mermaid đã đóng đủ ```; khối đang stream dở vẫn hiện dạng chữ.
  const segments = text.split(MERMAID_FENCE_RE);
  if (segments.length > 1) {
    return (
      <>
        {segments.map((segment, i) =>
          i % 2 === 1 ? (
            <AiMermaidBlock key={i} code={segment.trim()} />
          ) : (
            <AiFileMarkers key={i} text={segment} />
          ),
        )}
      </>
    );
  }
  return <AiFileMarkers text={text} />;
};

const AiFileMarkers = ({ text }: { text: string }) => {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(AI_FILE_MARKER_RE)) {
    const [marker, fileName, attachmentId] = match;
    nodes.push(<BoldText key={`t-${cursor}`} text={text.slice(cursor, match.index)} />);
    nodes.push(
      <AppButton
        key={`f-${match.index}`}
        type="button"
        variant="outline"
        size="sm"
        className="mx-0.5 my-1 h-auto max-w-full py-1 whitespace-normal"
        leftIcon={<Download className="size-3.5" />}
        onClick={() => downloadAiFile(attachmentId, fileName)}
      >
        <span className="break-all">{fileName}</span>
      </AppButton>,
    );
    cursor = match.index + marker.length;
  }
  nodes.push(<BoldText key={`t-${cursor}`} text={text.slice(cursor)} />);
  return <>{nodes}</>;
};

/** Câu trả lời đã lưu; trống khi lượt đó AI chỉ hiện thẻ hoặc biểu mẫu (không lưu lại được). */
export const AiSavedReply = ({ text }: { text: string }) => {
  const t = useTranslations("documents.ai");
  return text ? (
    <div className="text-foreground text-sm leading-relaxed wrap-break-word whitespace-pre-wrap">
      <AiInlineBold text={text} />
    </div>
  ) : (
    <p className="text-muted-foreground text-sm">{t("noTextReply")}</p>
  );
};

export const AiUserBubble = ({ text, children }: { text: string; children?: ReactNode }) => (
  <div className="flex flex-col items-end gap-2">
    {children}
    <div className="bg-primary text-primary-foreground max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm leading-relaxed wrap-break-word whitespace-pre-wrap shadow-2xs">
      {text}
    </div>
  </div>
);
