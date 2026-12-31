import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import type { DocumentLanguage } from "../types/document-library.type";

/** Nhãn ngôn ngữ của thư mục / tài liệu; chưa gắn thì không hiện gì. */
export const LanguageBadge = ({ language }: { language?: DocumentLanguage }) => {
  const t = useTranslations("documents.manage");
  if (!language || language === "NONE") return null;
  return <StatusBadge>{t(`language.${language}`)}</StatusBadge>;
};
