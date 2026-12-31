import { Folder, Handshake, Layers, Lightbulb, Shield, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import type { DocumentFolderTreeNode } from "../types/document-library.type";
import { LanguageBadge } from "./LanguageBadge";

/** `icon` BE trả là tên icon (nullable) — tên chưa khai báo thì dùng icon thư mục mặc định. */
const FOLDER_ICONS: Record<string, LucideIcon> = {
  layers: Layers,
  lightbulb: Lightbulb,
  handshake: Handshake,
  shield: Shield,
};

interface FolderCardsProps {
  folders: readonly DocumentFolderTreeNode[];
  onOpen: (id: number) => void;
}

/** Thư mục con cùng cấp, đứng trước danh sách file (khung cha có `@container`). */
export const FolderCards = ({ folders, onOpen }: FolderCardsProps) => {
  const t = useTranslations("documents.manage");

  return (
    <ul className="grid grid-cols-1 gap-3.5 @min-[36rem]:grid-cols-2">
      {folders.map((folder) => {
        const FolderIcon = (folder.icon && FOLDER_ICONS[folder.icon.toLowerCase()]) || Folder;
        return (
          <li
            key={folder.id}
            className="bg-card border-border hover:border-primary/40 relative flex items-start gap-3 rounded-xl border p-4 transition-colors"
          >
            <FolderIcon
              aria-hidden
              className="text-primary fill-primary/15 mt-0.5 size-4 shrink-0"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <button
                type="button"
                onClick={() => onOpen(folder.id)}
                className="text-foreground hover:text-primary focus-visible:after:ring-ring cursor-pointer text-left text-sm font-semibold wrap-anywhere transition-colors after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2"
              >
                {folder.name}
              </button>
              <p className="text-muted-foreground text-xs tabular-nums">
                {t("folders.documentCount", { count: folder.totalDocumentCount })}
              </p>
            </div>
            <LanguageBadge language={folder.effectiveLanguage} />
            {!folder.isActive && <StatusBadge>{t("inactive")}</StatusBadge>}
          </li>
        );
      })}
    </ul>
  );
};

interface FolderBreadcrumbProps {
  /** Từ thư mục gốc tới thư mục đang mở; rỗng là đang ở cấp ngoài cùng. */
  path: readonly DocumentFolderTreeNode[];
  onOpen: (id: number | null) => void;
}

/** Đường dẫn thư mục đang mở, bấm để quay lên cấp trên. */
export const FolderBreadcrumb = ({ path, onOpen }: FolderBreadcrumbProps) => {
  const t = useTranslations("documents.manage");
  const items = [{ id: null, name: t("folders.all") }, ...path];

  return (
    <nav aria-label={t("fields.folder")}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-semibold">
        {items.map((item, index) =>
          index === items.length - 1 ? (
            <li key={item.id} aria-current="page" className="text-foreground wrap-anywhere">
              {item.name}
            </li>
          ) : (
            <li key={item.id} className="text-muted-foreground flex items-center gap-x-1.5">
              <button
                type="button"
                onClick={() => onOpen(item.id)}
                className="hover:text-primary focus-visible:ring-ring cursor-pointer rounded-sm text-left wrap-anywhere transition-colors hover:underline focus-visible:ring-2 focus-visible:outline-none"
              >
                {item.name}
              </button>
              <span aria-hidden>/</span>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
};
