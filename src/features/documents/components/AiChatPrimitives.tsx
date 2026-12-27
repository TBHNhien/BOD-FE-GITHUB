"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { AI_FILE_MARKER_RE } from "@/shared/config/ai-agent";
import { normalizeSoftBreaks } from "../utils/soft-breaks.utils";
import { splitOpenUiBlocks } from "../utils/openui-blocks.utils";
import { AiFileCard } from "./ai-tools/AiFileCardTool";
import { AiFlowDiagram } from "./AiFlowDiagram";
import { OpenUiCards } from "./genui/OpenUiCards";

/** Nuốt luôn dòng trống quanh khối: khối đã có lề riêng, để lại sẽ thành khoảng trắng lớn. */
const MERMAID_FENCE_RE = /\s*```mermaid[ \t]*\r?\n([\s\S]*?)```\s*/g;
const INLINE_RE =
  /(\*\*[^*]+\*\*|\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s<>"'()[\]*]*[^\s<>"'()[\]*.,;:!?])/g;
const LINK_RE = /^(?:\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/\S+))$/;

const InlineText = ({ text }: { text: string }) => (
  <>
    {text.split(INLINE_RE).map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        return (
          <strong key={i} className="text-foreground font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      const link = LINK_RE.exec(part);
      if (link) {
        return (
          <a
            key={i}
            href={link[2] ?? link[3]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            {link[1] ?? link[3]}
          </a>
        );
      }
      return <span key={i}>{part}</span>;
    })}
  </>
);

/** Câu trả lời AI: các khối ```openui thành thẻ, phần còn lại là chữ và sơ đồ. */
export const AiReplyText = ({
  text,
  isRunning = false,
  canAnswer = false,
}: {
  text: string;
  isRunning?: boolean;
  canAnswer?: boolean;
}) => (
  <>
    {splitOpenUiBlocks(text, isRunning).map(({ kind, value, isOpen }, i) =>
      kind === "openui" ? (
        <OpenUiCards
          key={i}
          code={value}
          isStreaming={isRunning && Boolean(isOpen)}
          canAnswer={canAnswer}
        />
      ) : (
        <AiInlineBold key={i} text={value} />
      ),
    )}
  </>
);

/**
 * Renders `**bold**` and http(s) links from an AI reply and turns `[file: name · attachment att_<uuid>]`
 * into a file card with a download button; everything else stays plain text (React escapes it).
 */
const AiInlineBold = ({ text }: { text: string }) => {
  // Chỉ bắt khối mermaid đã đóng đủ ```; khối đang stream dở vẫn hiện dạng chữ.
  const segments = text.split(MERMAID_FENCE_RE);
  if (segments.length > 1) {
    return (
      <>
        {segments.map((segment, i) =>
          i % 2 === 1 ? (
            <AiFlowDiagram key={i} code={segment.trim()} />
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
    nodes.push(<InlineText key={`t-${cursor}`} text={text.slice(cursor, match.index).trimEnd()} />);
    nodes.push(
      <div key={`f-${match.index}`} className="whitespace-normal">
        <AiFileCard args={{ attachmentId, fileName }} />
      </div>,
    );
    cursor = match.index + marker.length;
  }
  const rest = text.slice(cursor);
  nodes.push(<InlineText key={`t-${cursor}`} text={cursor > 0 ? rest.trimStart() : rest} />);
  return <>{nodes}</>;
};

/** Phần chữ của câu trả lời đã lưu, khi không có `steps` để vẽ lại; trống nếu lượt đó AI chỉ hiện thẻ hoặc biểu mẫu. */
export const AiSavedReply = ({ text }: { text: string }) => {
  const t = useTranslations("documents.ai");
  return text ? (
    <div className="text-foreground text-sm leading-relaxed wrap-break-word whitespace-pre-wrap">
      <AiReplyText text={text} />
    </div>
  ) : (
    <p className="text-muted-foreground text-sm">{t("noTextReply")}</p>
  );
};

export const AiUserBubble = ({ text, children }: { text: string; children?: ReactNode }) => (
  <div className="flex flex-col items-end gap-2">
    {children}
    <div className="bg-primary text-primary-foreground max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm leading-relaxed wrap-break-word whitespace-pre-wrap shadow-2xs">
      {normalizeSoftBreaks(text)}
    </div>
  </div>
);
