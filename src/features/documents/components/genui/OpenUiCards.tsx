"use client";

import { useContext, useMemo } from "react";
import { AiChatSendContext } from "../ai-tools/ai-chat-send";
import { GenUiInvalid, GenUiSkeleton } from "./GenUiFrame";
import { describeOpenUiChoice, parseOpenUiCards } from "./openui.library";
import { GenUiCard } from "./useGenUiTools";

/** Draws one ```openui block of an AI reply with the same views as the `ui_*` tools. */
export const OpenUiCards = ({
  code,
  isStreaming,
  canAnswer,
}: {
  code: string;
  isStreaming: boolean;
  /** Only the latest reply takes a choice: in an earlier one the user has already moved on. */
  canAnswer: boolean;
}) => {
  const chat = useContext(AiChatSendContext);
  const { cards, hasLostPart } = useMemo(
    () => parseOpenUiCards(code, isStreaming),
    [code, isStreaming],
  );

  return (
    <div className="space-y-2 whitespace-normal">
      {cards.map((card, index) => (
        <GenUiCard
          key={index}
          name={card.toolName}
          args={card.args}
          isStreaming={isStreaming}
          respond={
            canAnswer && chat && !chat.disabled
              ? async (answer) => chat.send(describeOpenUiChoice(card, answer))
              : undefined
          }
        />
      ))}
      {isStreaming && cards.length === 0 && <GenUiSkeleton />}
      {hasLostPart && <GenUiInvalid name="OpenUI" />}
    </div>
  );
};
