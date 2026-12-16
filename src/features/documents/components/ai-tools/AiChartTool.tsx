"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { useState } from "react";
import { ToolCallStatus, useFrontendTool } from "@copilotkit/react-core/v2";
import { BarChart3, PieChart, TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ComboChart,
  DonutChart,
  DonutLegend,
  Skeleton,
  type ComboBarSeries,
  type ComboLineSeries,
  type DonutLegendItem,
  type DonutSegment,
} from "@/shared/components";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { formatNumber } from "@/shared/utils/format.utils";
import {
  AI_FRONTEND_TOOL_NAMES,
  renderChartSchema,
  sanitizeChartColor,
  type AiChartType,
  type RenderChartArgs,
} from "./ai-tools.schema";

const CHART_ICON: Record<AiChartType, typeof BarChart3> = {
  donut: PieChart,
  bar: BarChart3,
  line: TrendingUp,
};

interface AiChartCardProps {
  args: Partial<RenderChartArgs>;
  status: ToolCallStatus;
}

const formatDisplayValue = (value: number, unit: string | undefined): string => {
  const formatted = formatNumber(Math.round(value * 100) / 100);
  return unit ? `${formatted} ${unit}` : formatted;
};

/**
 * Hiển thị thuần giao diện từ số liệu BE/Agent trả sẵn (tuân thủ rule BE-First, FE không tự cộng dồn nghiệp vụ).
 */
export const AiChartCard = ({ args, status }: AiChartCardProps) => {
  const t = useTranslations("documents.ai.tools.chart");
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  if (status === ToolCallStatus.InProgress && !args.title) {
    return (
      <div className="border-border bg-card my-2 space-y-3 rounded-2xl border p-4 shadow-2xs">
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-44 w-full rounded-xl" />
      </div>
    );
  }

  const chartType: AiChartType = args.chartType ?? "bar";
  const Icon = CHART_ICON[chartType];
  const title = args.title ?? t("defaultTitle");

  const renderBody = () => {
    if (chartType === "donut") {
      const items = args.items ?? [];
      if (items.length === 0) {
        return <p className="text-muted-foreground py-6 text-center text-xs">{t("noData")}</p>;
      }

      const segments: DonutSegment[] = items.map((item, idx) => ({
        label: item.label,
        value: item.value,
        color: sanitizeChartColor(item.color, CHART_PALETTE[idx % CHART_PALETTE.length]),
        tooltipValue: item.formattedValue ?? formatDisplayValue(item.value, args.unit),
      }));

      const sliceTotal = segments.reduce((sum, segment) => sum + Math.max(0, segment.value), 0);
      const legendItems: DonutLegendItem[] = segments.map((seg, idx) => ({
        key: `${seg.label}-${idx}`,
        label: seg.label,
        color: seg.color,
        share: seg.value >= 0 ? calculateDonutShare(seg.value, sliceTotal) : undefined,
        value: (
          <span className="text-foreground font-semibold tabular-nums">{seg.tooltipValue}</span>
        ),
      }));

      const center =
        args.centerValue || args.centerLabel ? (
          <div className="flex flex-col items-center justify-center text-center">
            {args.centerValue && (
              <span className="text-foreground text-base font-bold tracking-tight tabular-nums">
                {args.centerValue}
              </span>
            )}
            {args.centerLabel && (
              <span className="text-muted-foreground mt-0.5 max-w-[92px] truncate text-[11px]">
                {args.centerLabel}
              </span>
            )}
          </div>
        ) : undefined;

      return (
        <div className="flex flex-col items-center justify-center gap-5 py-1 sm:flex-row sm:items-center">
          <DonutChart
            segments={segments}
            size={156}
            thickness={22}
            center={center}
            ariaLabel={title}
            showPercent
            hoveredLabel={hoveredLabel}
            onHoverChange={setHoveredLabel}
          />
          <DonutLegend
            items={legendItems}
            hoveredLabel={hoveredLabel}
            onHoverChange={setHoveredLabel}
          />
        </div>
      );
    }

    const labels = args.labels ?? [];
    const rawSeries = args.series ?? [];
    if (labels.length === 0 || rawSeries.length === 0) {
      return <p className="text-muted-foreground py-6 text-center text-xs">{t("noData")}</p>;
    }

    const bars: ComboBarSeries[] =
      chartType === "bar"
        ? rawSeries.map((seriesItem, idx) => ({
            label: seriesItem.label,
            values: seriesItem.values,
            color: sanitizeChartColor(seriesItem.color, CHART_PALETTE[idx % CHART_PALETTE.length]),
          }))
        : [];

    const lines: ComboLineSeries[] =
      chartType === "line"
        ? rawSeries.map((seriesItem, idx) => ({
            label: seriesItem.label,
            values: seriesItem.values,
            color: sanitizeChartColor(seriesItem.color, CHART_PALETTE[idx % CHART_PALETTE.length]),
            dashed: seriesItem.dashed,
          }))
        : [];

    return (
      <ComboChart
        labels={labels}
        bars={bars}
        lines={lines}
        height={224}
        ariaLabel={title}
        xAxis={args.xAxisKind ?? "none"}
        yAxis={args.yAxisKind ?? "none"}
        formatTick={(value) => formatDisplayValue(value, args.unit)}
      />
    );
  };

  return (
    <div className="border-border bg-card my-2 space-y-3 rounded-2xl border p-4 shadow-2xs">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Icon className="text-primary size-4 shrink-0" aria-hidden />
          <h4 className="text-foreground text-sm font-semibold">{title}</h4>
        </div>
        {args.unit && (
          <span className="text-muted-foreground text-xs">{t("unit", { unit: args.unit })}</span>
        )}
      </div>
      {renderBody()}
    </div>
  );
};

/**
 * Đăng ký Frontend Tool `render_chart` với CopilotKit.
 * Cho phép AI vẽ trực tiếp biểu đồ Donut / Cột / Đường chuẩn Mebisoft ngay trong câu trả lời chat.
 */
export const useRenderChartTool = (agentId?: string) => {
  useFrontendTool(
    {
      name: AI_FRONTEND_TOOL_NAMES.RENDER_CHART,
      agentId,
      description:
        "Render an interactive Mebisoft chart (donut, bar, or line) directly inside the chat bubble using numbers already computed by the backend or agent.",
      parameters: renderChartSchema,
      followUp: false,
      handler: async (args) => ({
        displayed: true,
        chartType: args.chartType,
        title: args.title,
      }),
      render: ({ args, status }) => <AiChartCard args={args} status={status} />,
    },
    [agentId],
  );
};
