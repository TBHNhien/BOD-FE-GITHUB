"use client";

import { Fragment, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/shared/utils/cn";

/** Up to this many blocks always share the row; a longer row scrolls sideways when the card is too narrow for it. */
const MAX_BLOCKS_IN_VIEW = 3;

/** Blocks joined by arrows: stacked in a narrow card, a single row from 36rem. The card around it must be an `@container`. */
export const GenUiBlockRow = ({
  label,
  blocks,
}: {
  label: string;
  blocks: { key: string; content: ReactNode }[];
}) => {
  const scrolls = blocks.length > MAX_BLOCKS_IN_VIEW;

  return (
    <ol
      aria-label={label}
      tabIndex={scrolls ? 0 : undefined}
      className={cn(
        "flex flex-col gap-2 @min-[36rem]:flex-row",
        scrolls &&
          "focus-visible:ring-ring/50 rounded-xl focus-visible:ring-2 focus-visible:outline-none @min-[36rem]:overflow-x-auto @min-[36rem]:pb-2.5",
      )}
    >
      {blocks.map(({ key, content }, index) => (
        <Fragment key={key}>
          {index > 0 && (
            <li className="text-primary flex shrink-0 items-center justify-center" aria-hidden>
              <ArrowRight className="size-4 rotate-90 @min-[36rem]:rotate-0" />
            </li>
          )}
          <li
            className={cn(
              "border-border bg-muted/40 min-w-0 space-y-1 rounded-xl border p-3 wrap-break-word @min-[36rem]:flex-1",
              scrolls && "@min-[36rem]:min-w-64",
            )}
          >
            {content}
          </li>
        </Fragment>
      ))}
    </ol>
  );
};
