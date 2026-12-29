"use client";

import { useLocale } from "next-intl";
import { tm } from "@/shared/utils/message.utils";

/** Hiển thị một khoá `labels.*` (dùng được trong Server Component và skeleton). */
export const Message = ({ id }: { id: string }) => <>{tm(id, useLocale())}</>;
