"use client";

import { useEffect, useRef, useState } from "react";
import type { Message, ToolMessage } from "@copilotkit/react-core/v2";
import { useTranslations } from "next-intl";
import { getAiActivity } from "./ai-tools/ai-activity";

/** Công cụ có khi xong trong vài chục ms: giữ mỗi câu đủ lâu để đọc, rồi nhảy thẳng tới việc mới nhất. */
const MIN_SHOWN_MS = 700;
/** Lâu không có chữ mới là AI đang làm việc khác mà `bod-api` không thấy (như tạo tệp Word), không còn viết trả lời. */
const WRITING_IDLE_MS = 4000;

/** Chữ của dòng xử lý khi câu trả lời đang chạy: nói AI đang làm gì, theo công cụ vừa gọi. */
export const AiActivityText = ({
  messages,
  toolMessages,
}: {
  messages: readonly Message[];
  toolMessages: ReadonlyMap<string, ToolMessage>;
}) => {
  const t = useTranslations("documents.ai");
  const { key, values, writtenLength } = getAiActivity(messages, toolMessages);

  const [idleLength, setIdleLength] = useState<number>();
  useEffect(() => {
    if (writtenLength === undefined) return;
    const timer = setTimeout(() => setIdleLength(writtenLength), WRITING_IDLE_MS);
    return () => clearTimeout(timer);
  }, [writtenLength]);
  const isIdle = writtenLength !== undefined && writtenLength === idleLength;
  const text = isIdle ? t("work.working") : t(key, values);

  const [shown, setShown] = useState(text);
  const shownAtRef = useRef(0);
  useEffect(() => {
    // Câu đầu tiên cũng tính từ lúc hiện ra.
    shownAtRef.current ||= Date.now();
    if (text === shown) return;
    const wait = Math.max(0, shownAtRef.current + MIN_SHOWN_MS - Date.now());
    const timer = setTimeout(() => {
      shownAtRef.current = Date.now();
      setShown(text);
    }, wait);
    return () => clearTimeout(timer);
  }, [text, shown]);

  return (
    <span key={shown} className="animate-in fade-in-0 min-w-0 truncate duration-200">
      {shown}
    </span>
  );
};
