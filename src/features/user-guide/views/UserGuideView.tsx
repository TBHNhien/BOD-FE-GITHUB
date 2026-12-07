"use client";

import {
  ArrowLeftRight,
  BookOpen,
  Building2,
  ChartColumn,
  FolderKanban,
  Handshake,
  Landmark,
  Layers,
  LineChart,
  TriangleAlert,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard, SettingsSectionPage } from "@/shared/components";

/** Một mục hướng dẫn; nội dung nằm trong i18n `userGuide.sections` để giữ vi/en đồng bộ. */
interface GuideSection {
  key: string;
  title: string;
  intro?: string;
  items?: string[];
  steps?: string[];
  table?: { columns: string[]; rows: string[][] };
  notes?: string[];
}

// Icon theo phân hệ, khớp icon trên sidebar.
const SECTION_ICONS: Record<string, LucideIcon> = {
  principles: BookOpen,
  m1Executive: Landmark,
  m1Hr: Users,
  m1General: LineChart,
  m2Projects: FolderKanban,
  m3Saas: Layers,
  m45Pending: Building2,
  m6Crm: Handshake,
  reverse: ArrowLeftRight,
  financeExample: Landmark,
  hrExample: Users,
  revenueCostTotalsExample: ChartColumn,
  projectFinance: FolderKanban,
  errors: TriangleAlert,
};

const GuideTable = ({ table }: { table: NonNullable<GuideSection["table"]> }) => (
  <div className="border-border overflow-x-auto rounded-xl border">
    <table className="w-full min-w-xl text-left text-sm">
      <thead className="bg-muted/40 text-muted-foreground text-xs">
        <tr>
          {table.columns.map((col) => (
            <th key={col} className="px-3 py-2 font-medium">
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row.join("|")} className="border-border border-t">
            {row.map((cell, i) => (
              <td
                key={`${i}-${cell}`}
                className={
                  i === 0
                    ? "text-foreground px-3 py-2 font-medium"
                    : "text-foreground px-3 py-2 tabular-nums"
                }
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** Cấu Hình Hệ Thống → Hướng dẫn sử dụng: số trên 6 phân hệ hiển thị lấy từ đâu và nhập thế nào. */
export const UserGuideView = () => {
  const t = useTranslations("userGuide");
  const sections = t.raw("sections") as GuideSection[];

  return (
    <SettingsSectionPage>
      <div className="space-y-5">
        {sections.map((section) => (
          <SectionCard
            key={section.key}
            titleIcon={SECTION_ICONS[section.key] ?? BookOpen}
            title={section.title}
          >
            <div className="space-y-4 text-sm leading-relaxed">
              {Boolean(section.intro) && <p className="text-foreground">{section.intro}</p>}

              {section.items && (
                <ul className="text-foreground list-disc space-y-1.5 pl-5">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {section.steps && (
                <ol className="space-y-2">
                  {section.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="bg-primary/10 text-primary inline-flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums">
                        {i + 1}
                      </span>
                      <span className="text-foreground pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              )}

              {section.table && <GuideTable table={section.table} />}

              {section.notes && (
                <ul className="bg-warning-soft/40 border-warning/50 space-y-1.5 rounded-xl border px-4 py-3 text-xs">
                  {section.notes.map((note) => (
                    <li key={note} className="text-foreground">
                      {note}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </SectionCard>
        ))}
      </div>
    </SettingsSectionPage>
  );
};
