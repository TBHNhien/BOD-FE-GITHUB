"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DetailSheet,
  ProgressBar,
  StatusBadge,
  TitlePill,
  TruncatedText,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { RiskItem } from "../../types/risk.type";
import {
  RISK_LEVEL_PROGRESS,
  RISK_LEVEL_TONE,
  RISK_STATUS_TEXT,
  RISK_STATUS_TONE,
} from "./risk.utils";

const MAX_SCORE = 25;

const OwnerAvatar = ({ initials }: { initials: string }) => (
  <span className="bg-brand-soft text-primary flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold">
    {initials}
  </span>
);

export const RiskRegister = ({ items }: { items: RiskItem[] }) => {
  const t = useTranslations("overview.risk");
  const [selected, setSelected] = useState<RiskItem | null>(null);
  const [listOpen, setListOpen] = useState(false);

  return (
    <section className="space-y-4">
      {/* Thanh tiêu đề full-width: nền xanh nhạt đổ từ trái sang phải, vạch xanh làm điểm nhấn bên trái. */}
      <div className="from-success/20 via-success/8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-linear-to-r to-transparent px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span aria-hidden className="bg-primary h-10 w-1 shrink-0 rounded-full" />
          <div className="min-w-0">
            <TitlePill>{t("registerTitle")}</TitlePill>
            <p className="text-muted-foreground mt-1.5 text-xs">{t("registerSubtitle")}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setListOpen(true)}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
        >
          {t("viewAll")}
          <ArrowRight className="size-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((risk) => (
          <button
            key={risk.code}
            type="button"
            onClick={() => setSelected(risk)}
            className="border-warning/60 bg-warning-soft/25 hover:border-primary/40 focus-visible:ring-ring/50 flex cursor-pointer flex-col rounded-2xl border border-dashed p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="text-xs">
                  <span className="text-primary font-mono font-semibold">{risk.code}</span>
                  <span className="text-muted-foreground"> · {risk.group}</span>
                </p>
                <TruncatedText
                  text={risk.description}
                  lines={2}
                  className="text-foreground text-sm leading-snug font-semibold"
                />
              </div>
              <StatusBadge tone={RISK_LEVEL_TONE[risk.level]} className="shrink-0">
                {t(`scale.${risk.level}`)}
              </StatusBadge>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-foreground text-xl font-bold tracking-tight tabular-nums">
                  {risk.score}
                  <span className="text-muted-foreground text-xs font-medium">/{MAX_SCORE}</span>
                </span>
                <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs">
                  {t("likelihood")}
                  <StatusBadge tone={RISK_LEVEL_TONE[risk.likelihood]}>
                    {t(`scale.${risk.likelihood}`)}
                  </StatusBadge>
                </span>
              </div>
              <ProgressBar
                value={(risk.score / MAX_SCORE) * 100}
                tone={RISK_LEVEL_PROGRESS[risk.level]}
                ariaLabel={t("score")}
              />
            </div>

            <div className="border-border mt-4 space-y-3 border-t pt-3 text-xs">
              <p className="text-muted-foreground flex gap-1.5">
                <span className="shrink-0 font-semibold">{t("response")}:</span>
                <TruncatedText text={risk.response} lines={1} as="span" className="min-w-0" />
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2">
                  <OwnerAvatar initials={risk.ownerInitials} />
                  <span className="leading-tight">
                    <span className="text-foreground block font-semibold">{risk.ownerName}</span>
                    <span className="text-muted-foreground block">{risk.ownerRole}</span>
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <span className="text-muted-foreground">{formatDisplayDate(risk.dueDate)}</span>
                  <StatusBadge tone={RISK_STATUS_TONE[risk.status]}>
                    {t(`status.${risk.status}`)}
                  </StatusBadge>
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      <DetailSheet open={listOpen} onOpenChange={setListOpen} title={t("registerTitle")}>
        <ul className="divide-border divide-y">
          {items.map((risk) => (
            <li key={risk.code} className="space-y-1.5 py-3 first:pt-0">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs">
                  <span className="text-primary font-mono font-semibold">{risk.code}</span>
                  <span className="text-muted-foreground"> · {risk.group}</span>
                </p>
                <StatusBadge tone={RISK_LEVEL_TONE[risk.level]} className="shrink-0">
                  {t(`scale.${risk.level}`)}
                </StatusBadge>
              </div>
              <p className="text-foreground text-sm leading-snug font-semibold">
                {risk.description}
              </p>
              <p className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tabular-nums">
                <span className="text-foreground font-semibold">
                  {risk.score}/{MAX_SCORE}
                </span>
                <span>
                  {risk.ownerName} · {risk.ownerRole}
                </span>
                <span>{formatDisplayDate(risk.dueDate)}</span>
                <span className={cn("font-semibold", RISK_STATUS_TEXT[risk.status])}>
                  {t(`status.${risk.status}`)}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </DetailSheet>

      <DetailSheet
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected ? selected.code : ""}
        description={selected?.group}
      >
        {Boolean(selected) && (
          <>
            <div className="space-y-1">
              <p className="text-muted-foreground text-xs">{t("sheet.description")}</p>
              <p className="text-foreground text-sm leading-relaxed">{selected!.description}</p>
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground text-xs">{t("sheet.level")}</dt>
                <dd>
                  <StatusBadge tone={RISK_LEVEL_TONE[selected!.level]}>
                    {t(`scale.${selected!.level}`)}
                  </StatusBadge>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("likelihood")}</dt>
                <dd className="text-foreground font-medium">
                  {t(`scale.${selected!.likelihood}`)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("owner")}</dt>
                <dd className="text-foreground font-medium">
                  {selected!.ownerName} · {selected!.ownerRole}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("dueDate")}</dt>
                <dd className="text-foreground font-medium tabular-nums">
                  {formatDisplayDate(selected!.dueDate)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("sheet.status")}</dt>
                <dd className={cn("font-semibold", RISK_STATUS_TEXT[selected!.status])}>
                  {t(`status.${selected!.status}`)}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground text-xs">{t("score")}</dt>
                <dd className="text-foreground font-medium tabular-nums">
                  {selected!.score}/{MAX_SCORE}
                </dd>
              </div>
            </dl>

            <div className="space-y-1">
              <p className="text-muted-foreground text-xs">{t("response")}</p>
              <p className="text-foreground text-sm leading-relaxed">{selected!.response}</p>
            </div>
            <p className="text-muted-foreground text-xs">{t("sheet.scoreFormula")}</p>
          </>
        )}
      </DetailSheet>
    </section>
  );
};
