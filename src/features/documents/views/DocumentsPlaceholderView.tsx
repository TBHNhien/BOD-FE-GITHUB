"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  Handshake,
  Layers,
  Lightbulb,
  Presentation,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppSearchInput, Page, SectionCard } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";

export type DocumentsSection = "overview" | "ai";

type FolderKey = "subsystem" | "solutions" | "partners";

interface SalesDocItem {
  id: string;
  title: string;
  fileType: "PDF" | "PPTX" | "DOCX" | "XLSX";
  subFolder: string;
  updatedAt: string;
  summary: string;
}

interface SalesFolderNode {
  key: FolderKey;
  icon: LucideIcon;
  subFolders: readonly string[];
  items: readonly SalesDocItem[];
}

const SALES_FOLDERS: readonly SalesFolderNode[] = [
  {
    key: "subsystem",
    icon: Layers,
    subFolders: ["CRM & Sales", "HR & KPI", "MobiSign & OCR", "Data Warehouse"],
    items: [
      {
        id: "sub-crm",
        title: "Hồ Sơ Năng Lực SubSystem CRM & Call Center",
        fileType: "PDF",
        subFolder: "CRM & Sales",
        updatedAt: "10/12/2026",
        summary: "Kiến trúc tính năng, kịch bản triển khai và tích hợp tổng đài doanh nghiệp.",
      },
      {
        id: "sub-hr",
        title: "Tài Liệu Giới Thiệu SubSystem HR & Đánh Giá KPI",
        fileType: "PPTX",
        subFolder: "HR & KPI",
        updatedAt: "08/12/2026",
        summary: "Quy trình quản trị nhân sự, chấm công, tính lương và KPI đa phòng ban.",
      },
      {
        id: "sub-sign",
        title: "MobiSign — Hợp Đồng Số 2D & MobiAI OCR",
        fileType: "PDF",
        subFolder: "MobiSign & OCR",
        updatedAt: "06/12/2026",
        summary: "Luồng ký số hợp đồng điện tử và bóc tách dữ liệu tự động bằng OCR AI.",
      },
      {
        id: "sub-dwh",
        title: "Kiến Trúc Data Warehouse & BI Điều Hành",
        fileType: "PDF",
        subFolder: "Data Warehouse",
        updatedAt: "04/12/2026",
        summary: "Tổng quan kho dữ liệu tập trung và báo cáo quản trị theo thời gian thực.",
      },
    ],
  },
  {
    key: "solutions",
    icon: Lightbulb,
    subFolders: ["Chuyển Đổi Số Nhà Nước", "Hành Chính & Số Hóa", "Doanh Nghiệp & Bán Lẻ"],
    items: [
      {
        id: "sol-dx-kpi",
        title: "Giải Pháp Đánh Giá KPI Cấp Tỉnh / Xã Phường",
        fileType: "PPTX",
        subFolder: "Chuyển Đổi Số Nhà Nước",
        updatedAt: "10/12/2026",
        summary: "Bộ tiêu chí theo dõi tiến độ, đo lường hiệu quả cải cách hành chính công.",
      },
      {
        id: "sol-digitize",
        title: "Giải Pháp Số Hóa Giấy Tờ & Lưu Trữ Điện Tử",
        fileType: "PDF",
        subFolder: "Hành Chính & Số Hóa",
        updatedAt: "09/12/2026",
        summary: "Quy trình số hóa hồ sơ, nhận dạng OCR tiếng Việt và tra cứu tập trung.",
      },
      {
        id: "sol-ocop",
        title: "Giải Pháp Quản Lý Sản Phẩm OCOP & Truy Xuất Nguồn Gốc",
        fileType: "DOCX",
        subFolder: "Chuyển Đổi Số Nhà Nước",
        updatedAt: "07/12/2026",
        summary: "Hồ sơ chấm điểm OCOP, sàn kết nối cung cầu và tem truy xuất địa phương.",
      },
      {
        id: "sol-enterprise",
        title: "Gói Giải Pháp Chuyển Đổi Số Doanh Nghiệp Toàn Diện",
        fileType: "XLSX",
        subFolder: "Doanh Nghiệp & Bán Lẻ",
        updatedAt: "05/12/2026",
        summary: "Bảng cấu hình gói giải pháp thương mại, phạm vi triển khai và lộ trình bàn giao.",
      },
    ],
  },
  {
    key: "partners",
    icon: Handshake,
    subFolders: ["IOTLink / Map4D", "Đối Tác Hạ Tầng & Cloud"],
    items: [
      {
        id: "prt-iotlink",
        title: "Hồ Sơ Hợp Tác Tích Hợp Hệ Sinh Thái — IOTLink (Map4D)",
        fileType: "PPTX",
        subFolder: "IOTLink / Map4D",
        updatedAt: "10/12/2026",
        summary: "Danh mục SubSystem Mebisoft kết hợp bản đồ số Map4D cho dự án liên kết.",
      },
      {
        id: "prt-cloud",
        title: "Bộ Tài Liệu Giới Thiệu Năng Lực Gửi Đối Tác Liên Kết",
        fileType: "PDF",
        subFolder: "Đối Tác Hạ Tầng & Cloud",
        updatedAt: "08/12/2026",
        summary: "Tài liệu chuẩn gửi đối tác không xung đột nghiệp vụ để phối hợp đấu thầu chung.",
      },
    ],
  },
];

const fileIconOf = (type: SalesDocItem["fileType"]) => {
  if (type === "PPTX") return Presentation;
  if (type === "XLSX") return FileSpreadsheet;
  return FileText;
};

/**
 * 5.1 Tổng Quan - Tài Liệu (BOD Sales — chốt họp BOD 10/12/2026):
 * Cây thư mục tài liệu gồm 3 nhóm gốc: `SubSystem`, `Giải Pháp`, `Đối Tác Liên Kết`.
 */
export const DocumentsPlaceholderView = ({ section }: { section: DocumentsSection }) => {
  const t = useTranslations("documents");
  const isAi = section === "ai";

  const [selectedFolder, setSelectedFolder] = useState<FolderKey>("subsystem");
  const [selectedSubFolder, setSelectedSubFolder] = useState<string | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<Record<FolderKey, boolean>>({
    subsystem: true,
    solutions: true,
    partners: true,
  });
  const [search, setSearch] = useState("");

  const activeFolder = useMemo(
    () => SALES_FOLDERS.find((f) => f.key === selectedFolder) ?? SALES_FOLDERS[0]!,
    [selectedFolder],
  );

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return activeFolder.items.filter((item) => {
      if (selectedSubFolder && item.subFolder !== selectedSubFolder) return false;
      if (!q) return true;
      return `${item.title} ${item.subFolder} ${item.summary}`.toLowerCase().includes(q);
    });
  }, [activeFolder, search, selectedSubFolder]);

  const toggleExpand = (key: FolderKey) => {
    setExpandedFolders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Page
      title={isAi ? t("aiTitle") : t("overviewTitle")}
      subtitle={isAi ? t("aiSubtitle") : t("overviewSubtitle")}
      titleIcon={isAi ? Sparkles : FileText}
      actions={
        <Link href={PATHS.DOCUMENTS.AI}>
          <AppButton variant="outline" size="sm" leftIcon={<Sparkles className="size-4" />}>
            {t("library.askAi")}
          </AppButton>
        </Link>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Cột trái: Cây thư mục chuẩn 3 nhánh gốc */}
        <SectionCard
          mock
          className="lg:col-span-4 xl:col-span-3"
          title={t("library.treeTitle")}
          titleIcon={FolderOpen}
        >
          <nav aria-label={t("library.treeTitle")} className="space-y-1.5">
            {SALES_FOLDERS.map((folder) => {
              const isSelected = selectedFolder === folder.key;
              const isExpanded = expandedFolders[folder.key];
              const FolderIcon = folder.icon;

              return (
                <div key={folder.key} className="space-y-1">
                  <div
                    className={cn(
                      "flex items-center gap-1 rounded-xl px-2 py-2 text-sm font-semibold transition-colors",
                      isSelected && !selectedSubFolder
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-muted/60",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleExpand(folder.key)}
                      aria-label={t(`library.folders.${folder.key}.name`)}
                      className="text-muted-foreground hover:text-foreground p-0.5"
                    >
                      {isExpanded ? (
                        <ChevronDown className="size-4" aria-hidden />
                      ) : (
                        <ChevronRight className="size-4" aria-hidden />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFolder(folder.key);
                        setSelectedSubFolder(null);
                      }}
                      className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                    >
                      <span className="inline-flex min-w-0 items-center gap-2">
                        <FolderIcon className="text-primary size-4 shrink-0" aria-hidden />
                        <span className="truncate">{t(`library.folders.${folder.key}.name`)}</span>
                      </span>
                      <span className="text-muted-foreground shrink-0 text-xs font-medium tabular-nums">
                        {folder.items.length}
                      </span>
                    </button>
                  </div>

                  {isExpanded && (
                    <ul className="border-border ml-5 space-y-0.5 border-l pl-2.5">
                      {folder.subFolders.map((sub) => {
                        const subActive = isSelected && selectedSubFolder === sub;
                        const subCount = folder.items.filter((i) => i.subFolder === sub).length;
                        return (
                          <li key={sub}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedFolder(folder.key);
                                setSelectedSubFolder(sub);
                              }}
                              className={cn(
                                "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors",
                                subActive
                                  ? "bg-primary/10 text-primary font-semibold"
                                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                              )}
                            >
                              <span className="inline-flex min-w-0 items-center gap-1.5">
                                <Folder className="size-3.5 shrink-0" aria-hidden />
                                <span className="truncate">{sub}</span>
                              </span>
                              <span className="shrink-0 tabular-nums">{subCount}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </SectionCard>

        {/* Cột phải: Nội dung thư mục đang chọn */}
        <SectionCard
          mock
          className="lg:col-span-8 xl:col-span-9"
          title={
            selectedSubFolder
              ? `${t(`library.folders.${activeFolder.key}.name`)} / ${selectedSubFolder}`
              : t(`library.folders.${activeFolder.key}.name`)
          }
          titleIcon={activeFolder.icon}
          headerRight={
            <AppSearchInput
              value={search}
              placeholder={t("library.searchPlaceholder")}
              onDebouncedValueChange={setSearch}
              className="w-56 sm:w-64"
            />
          }
        >
          <p className="text-muted-foreground mb-4 text-xs">
            {t(`library.folders.${activeFolder.key}.description`)}
          </p>

          {visibleItems.length === 0 ? (
            <p className="text-muted-foreground py-8 text-center text-sm">{t("library.empty")}</p>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {visibleItems.map((doc) => {
                const DocIcon = fileIconOf(doc.fileType);
                return (
                  <article
                    key={doc.id}
                    className="border-border bg-card hover:border-primary/40 flex flex-col gap-2.5 rounded-xl border p-4 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <span className="bg-primary/10 text-primary inline-flex size-9 shrink-0 items-center justify-center rounded-xl">
                          <DocIcon className="size-4" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-foreground text-sm leading-snug font-semibold">
                            {doc.title}
                          </h3>
                          <p className="text-muted-foreground mt-0.5 text-xs">{doc.subFolder}</p>
                        </div>
                      </div>
                      <span className="bg-muted text-foreground shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold">
                        {doc.fileType}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed">{doc.summary}</p>
                    <div className="border-border mt-auto flex items-center justify-between border-t pt-2.5 text-xs">
                      <span className="text-muted-foreground tabular-nums">
                        {t("library.updatedLabel")}: {doc.updatedAt}
                      </span>
                      <Link
                        href={PATHS.DOCUMENTS.AI}
                        className="text-primary font-semibold hover:underline"
                      >
                        {t("library.askAiShort")}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </SectionCard>
      </div>
    </Page>
  );
};
