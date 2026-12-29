"use client";

import { useLocale } from "next-intl";
import { tl } from "@/shared/utils/literal.utils";

/** Câu viết cứng bằng tiếng Việt, dịch theo ngôn ngữ đang chọn (dùng được trong Server Component). */
export const Literal = ({ text }: { text: string }) => <>{tl(text, useLocale())}</>;
