"use client";

import {
  ArrowDown,
  ArrowRight,
  Calculator,
  ChartColumn,
  ChartLine,
  ChartPie,
  ChevronRight,
  Filter,
  ListChecks,
  MonitorCheck,
  PencilLine,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import type { GuideBlock, GuideChartKind } from "../types/user-guide.type";
import { GuideIllustration } from "./GuideIllustration";

const CHART_ICONS: Record<GuideChartKind, LucideIcon> = {
  donut: ChartPie,
  bars: ChartColumn,
  line: ChartLine,
  funnel: Filter,
  list: ListChecks,
};

/** Đường dẫn menu "A → B → C" vẽ thành chuỗi nhãn để người dùng bấm theo từng bước. */
export const GuidePath = ({ path }: { path: string }) => (
  <span className="inline-flex flex-wrap items-center gap-1 align-middle">
    {path.split(" → ").map((part, i) => (
      <span key={`${i}-${part}`} className="inline-flex items-center gap-1">
        {i > 0 && <ChevronRight aria-hidden className="text-muted-foreground size-3 shrink-0" />}
        <span className="bg-card border-border text-foreground rounded-full border px-2 py-0.5 text-xs font-medium">
          {part}
        </span>
      </span>
    ))}
  </span>
);

const FlowStep = ({
  order,
  icon: Icon,
  label,
  children,
}: {
  order: number;
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) => (
  <div className="bg-muted/40 min-w-0 rounded-xl p-3">
    <p className="text-foreground flex items-center gap-2 text-xs font-semibold">
      <span className="bg-primary text-primary-foreground inline-flex size-5 shrink-0 items-center justify-center rounded-full tabular-nums">
        {order}
      </span>
      <Icon aria-hidden className="text-primary size-4 shrink-0" />
      {label}
    </p>
    <div className="mt-3 space-y-2 text-sm leading-relaxed">{children}</div>
  </div>
);

const FlowArrow = () => (
  <div aria-hidden className="text-muted-foreground flex items-center justify-center">
    <ArrowDown className="size-4 @min-[56rem]:hidden" />
    <ArrowRight className="hidden size-4 @min-[56rem]:block" />
  </div>
);

/** Một khối BOD nhìn thấy, kể theo 3 bước: Bạn nhập → Hệ thống tính → Màn hình hiện. */
export const GuideBlockCard = ({ block }: { block: GuideBlock }) => {
  const t = useTranslations("userGuide");

  return (
    <SectionCard titleIcon={CHART_ICONS[block.chart]} title={block.title}>
      <div className="@container">
        <div className="grid grid-cols-1 gap-2 @min-[56rem]:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <FlowStep order={1} icon={PencilLine} label={t("labels.input")}>
            <ul className="space-y-2">
              {block.input.map((path) => (
                <li key={path}>
                  <GuidePath path={path} />
                </li>
              ))}
            </ul>
            {block.example && block.example.inputs.length > 0 && (
              <div className="pt-1">
                <p className="text-muted-foreground text-xs font-medium">
                  {t("labels.exampleInput")}
                </p>
                <dl className="divide-border/80 mt-1 divide-y divide-dashed text-xs">
                  {block.example.inputs.map(([label, value]) => (
                    <div key={label} className="flex items-start justify-between gap-3 py-1.5">
                      <dt className="text-foreground">{label}</dt>
                      <dd className="text-foreground text-right font-semibold tabular-nums">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </FlowStep>

          <FlowArrow />

          <FlowStep order={2} icon={Calculator} label={t("labels.calc")}>
            {Boolean(block.formula) && (
              <p className="bg-card border-primary/40 text-foreground rounded-lg border px-3 py-2 text-xs font-semibold">
                {block.formula}
              </p>
            )}
            <ul className="text-foreground list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
              {block.calc.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </FlowStep>

          <FlowArrow />

          <FlowStep order={3} icon={MonitorCheck} label={t("labels.show")}>
            {block.example && block.example.outputs.length > 0 && (
              <GuideIllustration
                kind={block.chart}
                rows={block.example.outputs}
                ariaLabel={t("labels.illustrationAria", { title: block.title })}
              />
            )}
            {Boolean(block.example?.result) && (
              <p className="text-foreground text-xs leading-relaxed">{block.example?.result}</p>
            )}
            <p className="text-muted-foreground text-xs">{t("labels.sampleNote")}</p>
          </FlowStep>
        </div>

        {block.notes && block.notes.length > 0 && (
          <ul className="bg-warning-soft/40 border-warning/50 text-foreground mt-3 space-y-1.5 rounded-xl border px-4 py-3 text-xs leading-relaxed">
            {block.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}
      </div>
    </SectionCard>
  );
};
