"use client";

import { useState } from "react";
import { Download, Link2, User } from "lucide-react";
import { parseAsStringLiteral, useQueryState } from "nuqs";
import { useTranslations } from "next-intl";
import {
  AppButton,
  DetailSheet,
  FilterPillSelect,
  ProgressBar,
  StatusBadge,
  Tabs,
  TabsList,
  TabsTrigger,
  TitlePill,
  TruncatedText,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { downloadCsv } from "@/shared/utils/csv.utils";
import { formatNumber } from "@/shared/utils/format.utils";
import type {
  OkrObjective,
  OkrPriority,
  OkrStatus,
  StrategyInitiative,
} from "../../types/strategy.type";
import {
  OKR_PRIORITY_TONE,
  OKR_PROGRESS_TONE,
  OKR_STATUS_TEXT,
  OKR_STATUS_TONE,
} from "./strategy.utils";

const DEPARTMENT_TABS = [
  "all",
  "sales",
  "product",
  "delivery",
  "tech",
  "operations",
  "other",
] as const;

interface OkrObjectiveListProps {
  objectives: OkrObjective[];
  initiatives: StrategyInitiative[];
}

export const OkrObjectiveList = ({ objectives, initiatives }: OkrObjectiveListProps) => {
  const t = useTranslations("overview.strategy");
  const [dept, setDept] = useQueryState(
    "dept",
    parseAsStringLiteral(DEPARTMENT_TABS)
      .withDefault("all")
      .withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [selected, setSelected] = useState<OkrObjective | null>(null);
  // "Hiển thị": Objective kèm Key Result, hoặc chỉ Objective (ẩn danh sách KR trong thẻ).
  const [viewMode, setViewMode] = useState<"all" | "objective">("all");

  const countOf = (tab: (typeof DEPARTMENT_TABS)[number]) =>
    tab === "all" ? objectives.length : objectives.filter((o) => o.department === tab).length;
  const visible = dept === "all" ? objectives : objectives.filter((o) => o.department === dept);

  // Xuất đúng các Objective đang hiển thị (theo tab phòng ban) kèm Key Result của chúng.
  const handleExport = () => {
    const row = (
      code: string,
      type: string,
      title: string,
      department: string,
      owner: string,
      priority: OkrPriority,
      progress: number,
      status: OkrStatus,
    ) => [
      code,
      type,
      title,
      department,
      owner,
      t(`priority.${priority}`),
      progress,
      t(`status.${status}`),
    ];

    downloadCsv(t("export.fileName"), [
      [
        t("export.colCode"),
        t("export.colType"),
        t("export.colTitle"),
        t("export.colDepartment"),
        t("export.colOwner"),
        t("export.colPriority"),
        t("export.colProgress"),
        t("export.colStatus"),
      ],
      ...visible.flatMap((o) => [
        row(
          o.code,
          t("export.typeObjective"),
          o.title,
          t(`tabs.${o.department}`),
          o.ownerName,
          o.priority,
          o.progress,
          o.status,
        ),
        ...o.keyResults.map((kr) =>
          row(
            kr.code,
            t("export.typeKeyResult"),
            kr.title,
            t(`tabs.${o.department}`),
            kr.ownerName,
            kr.priority,
            kr.progress,
            kr.status,
          ),
        ),
      ]),
    ]);
  };

  const initiativeNames = (selected?.initiativeCodes ?? []).map((code) => {
    const found = initiatives.find((i) => i.code === code);
    return found ? `${code} – ${found.name}` : code;
  });

  return (
    <section id="okr-list" className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <TitlePill>{t("okrListTitle")}</TitlePill>
          <p className="text-muted-foreground mt-1.5 text-xs">{t("okrListSubtitle")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <FilterPillSelect
            compact
            label={t("viewMode.label")}
            value={viewMode}
            onChange={(next) => setViewMode(next === "objective" ? "objective" : "all")}
            options={[
              { value: "all", label: t("viewMode.all") },
              { value: "objective", label: t("viewMode.objective") },
            ]}
          />
          <AppButton
            variant="outline"
            leftIcon={<Download className="size-4" />}
            onClick={handleExport}
          >
            {t("export.button")}
          </AppButton>
        </div>
      </div>

      <Tabs value={dept} onValueChange={(value) => void setDept(value as typeof dept)}>
        <TabsList>
          {DEPARTMENT_TABS.map((tab) => (
            <TabsTrigger key={tab} value={tab} className="px-3.5">
              {t(`tabs.${tab}`)} <span className="tabular-nums">({countOf(tab)})</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {visible.length === 0 && <p className="text-muted-foreground text-sm">{t("emptyList")}</p>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {visible.map((objective) => (
          <button
            key={objective.code}
            type="button"
            onClick={() => setSelected(objective)}
            className="border-warning/60 bg-warning-soft/25 hover:border-primary/40 focus-visible:ring-ring/50 flex cursor-pointer flex-col rounded-2xl border border-dashed p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="text-xs font-semibold">
                  <span className="text-primary font-mono">{objective.code}</span>
                  <span className="text-muted-foreground font-medium">
                    {" "}
                    · {t(`tabs.${objective.department}`)}
                  </span>
                </p>
                <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                  {objective.title}
                </h3>
                <p className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                  <User aria-hidden className="size-3.5 shrink-0" />
                  {objective.ownerName} ({objective.ownerRole})
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1.5">
                <StatusBadge tone={OKR_PRIORITY_TONE[objective.priority]}>
                  {t(`priority.${objective.priority}`)}
                </StatusBadge>
                <StatusBadge tone={OKR_STATUS_TONE[objective.status]}>
                  {t(`status.${objective.status}`)}
                </StatusBadge>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <ProgressBar
                value={objective.progress}
                tone={OKR_PROGRESS_TONE[objective.status]}
                ariaLabel={objective.title}
              />
              <span className="text-foreground text-xl font-bold tracking-tight tabular-nums">
                {formatNumber(objective.progress)}%
              </span>
            </div>

            <ul
              className={cn(
                "divide-border mt-4 divide-y border-t",
                viewMode === "objective" && "hidden",
              )}
            >
              {objective.keyResults.map((kr) => (
                <li
                  key={kr.code}
                  className="grid grid-cols-[3.25rem_1fr_auto] items-start gap-2 py-2.5 last:pb-0"
                >
                  <span className="text-muted-foreground font-mono text-xs">{kr.code}</span>
                  <div className="min-w-0 space-y-1">
                    <TruncatedText text={kr.title} lines={1} className="text-foreground text-xs" />
                    <p className="text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1">
                        <User aria-hidden className="size-3.5 shrink-0" />
                        {kr.ownerName}
                      </span>
                      <StatusBadge tone={OKR_PRIORITY_TONE[kr.priority]}>
                        {t(`priority.${kr.priority}`)}
                      </StatusBadge>
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={cn(
                        "text-xs font-semibold tabular-nums",
                        OKR_STATUS_TEXT[kr.status],
                      )}
                    >
                      {formatNumber(kr.progress)}%
                    </span>
                    <span className={cn("text-xs font-medium", OKR_STATUS_TEXT[kr.status])}>
                      {t(`status.${kr.status}`)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            {objective.initiativeCodes.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t pt-3">
                <Link2 aria-hidden className="text-muted-foreground size-3.5" />
                <span className="text-muted-foreground text-xs">{t("initiativesLinked")}:</span>
                {objective.initiativeCodes.map((code) => (
                  <span
                    key={code}
                    className="bg-success-soft text-success rounded-md px-2 py-0.5 font-mono text-xs font-bold"
                  >
                    {code}
                  </span>
                ))}
              </div>
            )}
          </button>
        ))}
      </div>

      <DetailSheet
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected ? `${selected.code} – ${selected.title}` : ""}
        description={t("okrListSubtitle")}
      >
        {Boolean(selected) && (
          <>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground text-xs">{t("sheet.owner")}</dt>
                <dd className="text-foreground font-medium">
                  {selected!.ownerName} · {selected!.ownerRole}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("sheet.department")}</dt>
                <dd className="text-foreground font-medium">{t(`tabs.${selected!.department}`)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("sheet.priority")}</dt>
                <dd className="text-foreground font-medium">
                  {t(`priority.${selected!.priority}`)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("sheet.status")}</dt>
                <dd>
                  <StatusBadge tone={OKR_STATUS_TONE[selected!.status]}>
                    {t(`status.${selected!.status}`)}
                  </StatusBadge>
                </dd>
              </div>
            </dl>

            <div className="space-y-2">
              <p className="text-muted-foreground text-xs">{t("sheet.progress")}</p>
              <p className="text-foreground text-2xl font-bold tracking-tight tabular-nums">
                {formatNumber(selected!.progress)}%
              </p>
              <ProgressBar
                value={selected!.progress}
                tone={OKR_PROGRESS_TONE[selected!.status]}
                ariaLabel={selected!.title}
              />
            </div>

            <div className="space-y-2">
              <h4 className="text-foreground text-sm font-semibold">{t("sheet.keyResults")}</h4>
              <ul className="divide-border divide-y">
                {selected!.keyResults.map((kr) => (
                  <li key={kr.code} className="space-y-1.5 py-2.5 first:pt-0">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-foreground text-sm">
                        <span className="text-muted-foreground mr-1.5 font-mono text-xs">
                          {kr.code}
                        </span>
                        {kr.title}
                      </p>
                      <span
                        className={cn(
                          "text-sm font-semibold tabular-nums",
                          OKR_STATUS_TEXT[kr.status],
                        )}
                      >
                        {formatNumber(kr.progress)}%
                      </span>
                    </div>
                    <ProgressBar
                      value={kr.progress}
                      tone={OKR_PROGRESS_TONE[kr.status]}
                      ariaLabel={kr.title}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-foreground text-sm font-semibold">{t("sheet.initiatives")}</h4>
              {initiativeNames.length === 0 && (
                <p className="text-muted-foreground text-xs">{t("sheet.noInitiatives")}</p>
              )}
              <ul className="space-y-1">
                {initiativeNames.map((name) => (
                  <li key={name} className="text-foreground text-sm">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </DetailSheet>
    </section>
  );
};
