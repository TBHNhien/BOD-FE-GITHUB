"use client";

import { createContext } from "react";
import type { AiDocumentRef } from "../../utils/ai-document-rows.utils";

/** Tài liệu các công cụ đã trả về trong phiên chat, để bảng AI vẽ gắn được link mở và nút tải về. */
export const AiThreadDocumentsContext = createContext<readonly AiDocumentRef[]>([]);
