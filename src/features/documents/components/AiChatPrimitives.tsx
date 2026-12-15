import type { ReactNode } from "react";

/** Renders `**bold**` from an AI reply; everything else stays plain text (React escapes it). */
export const AiInlineBold = ({ text }: { text: string }) => (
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

export const AiUserBubble = ({ text, children }: { text: string; children?: ReactNode }) => (
  <div className="flex flex-col items-end gap-2">
    {children}
    <div className="bg-primary text-primary-foreground max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm leading-relaxed wrap-break-word whitespace-pre-wrap shadow-2xs">
      {text}
    </div>
  </div>
);
