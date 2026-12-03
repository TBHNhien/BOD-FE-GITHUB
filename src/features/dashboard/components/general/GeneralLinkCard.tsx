"use client";

import { Monitor, Package, Settings, Share2, UsersRound, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatNumber } from "@/shared/utils/format.utils";
import type { GeneralAmount, GeneralMockData, GeneralRevenueCode } from "../../types/general.type";

/** Toạ độ nền sơ đồ 400×250; các nút HTML đặt theo % của cùng hệ này để mũi tên SVG khớp với nút. */
const pctX = (x: number) => `${(x / 400) * 100}%`;
const pctY = (y: number) => `${(y / 250) * 100}%`;

const ARROW = "var(--success)";

/** Mũi tên cong có đầu mũi tên: mỗi đường là một cung Bézier, đầu mũi tên là marker cuối đường. */
const CURVES = [
  "M72 40 C80 -4 138 -4 156 58", // Dự án → Khách hàng (cung phía trên bên trái)
  "M328 40 C320 -4 262 -4 244 58", // SaaS → Khách hàng (cung phía trên bên phải)
  "M62 176 C68 228 90 232 108 220", // Dự án → Dịch vụ khác
  "M338 176 C332 228 310 232 292 220", // SaaS → Dịch vụ khác
];

interface NodeProps {
  icon: LucideIcon;
  tint: string;
  label: string;
  amount: number | null;
  percent: number | null;
  style: React.CSSProperties;
}

const Node = ({ icon: Icon, tint, label, amount, percent, style }: NodeProps) => (
  <div
    style={style}
    className={cn(
      "absolute flex flex-col items-center justify-center rounded-2xl text-center",
      tint,
    )}
  >
    <Icon className="text-primary size-6" />
    <p className="text-foreground mt-0.5 text-xs font-bold sm:text-sm">{label}</p>
    <p className="text-foreground text-xs font-bold tabular-nums sm:text-sm">
      {amount !== null ? formatBillionVnd(amount) : "—"}
    </p>
    <p className="text-muted-foreground text-xs tabular-nums">
      {percent !== null ? `(${percent}%)` : "—"}
    </p>
  </div>
);

/** MOCK: liên kết Dự án – SaaS – Khách hàng, các mũi tên cong nối nút "Khách hàng" ở giữa. */
export const GeneralLinkCard = ({
  mock,
  revenueMix,
  className,
}: {
  mock: GeneralMockData;
  revenueMix?: readonly GeneralAmount<GeneralRevenueCode>[];
  className?: string;
}) => {
  const t = useTranslations("overview.general.link");
  const mix = revenueMix ?? mock.revenueMix;
  const total = mix.reduce((sum, i) => sum + (i.amountBillion ?? 0), 0);
  const amountOf = (code: GeneralRevenueCode): number | null =>
    mix.find((i) => i.code === code)?.amountBillion ?? null;
  const pct = (v: number | null): number | null =>
    v !== null && total > 0 ? Math.round((v / total) * 100) : null;

  const projectAmt = amountOf("project");
  const saasAmt = amountOf("saas");
  const otherAmt = amountOf("other");
  const otherPct = pct(otherAmt);

  return (
    <SectionCard mock titleIcon={Share2} title={t("title")} className={className}>
      <div className="relative mx-auto aspect-[400/250] w-full max-w-md">
        <svg
          viewBox="0 0 400 250"
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <defs>
            <marker
              id="link-arrow-head"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill={ARROW} />
            </marker>
          </defs>
          <circle
            cx="200"
            cy="108"
            r="58"
            fill="none"
            stroke={ARROW}
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />
          {CURVES.map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke={ARROW}
              strokeWidth="2"
              strokeLinecap="round"
              markerEnd="url(#link-arrow-head)"
            />
          ))}
        </svg>

        <Node
          icon={Package}
          tint="bg-success-soft/70"
          label={t("project")}
          amount={projectAmt}
          percent={pct(projectAmt)}
          style={{ left: pctX(6), top: pctY(46), width: pctX(104), height: pctY(130) }}
        />
        <Node
          icon={Monitor}
          tint="bg-chart-4/10"
          label={t("saas")}
          amount={saasAmt}
          percent={pct(saasAmt)}
          style={{ left: pctX(290), top: pctY(46), width: pctX(104), height: pctY(130) }}
        />

        <div
          style={{ left: pctX(142), top: pctY(50), width: pctX(116), height: pctY(116) }}
          className="absolute flex flex-col items-center justify-center rounded-full text-center"
        >
          <UsersRound className="text-primary size-7" />
          <span className="text-foreground text-xl font-bold tabular-nums">
            {mock.customers.value !== null ? formatNumber(mock.customers.value) : "—"}
          </span>
          <span className="text-muted-foreground text-xs">{t("customers")}</span>
        </div>

        <div
          style={{ left: pctX(110), top: pctY(194), width: pctX(180), height: pctY(54) }}
          className="bg-chart-5/10 absolute flex items-center justify-center gap-2 rounded-2xl px-2.5"
        >
          <Settings className="text-chart-4 size-5 shrink-0" />
          <div className="min-w-0">
            <p className="text-foreground text-xs leading-tight font-bold sm:text-sm">
              {t("other")}
            </p>
            <p className="text-foreground text-xs tabular-nums">
              {otherAmt !== null
                ? `${formatBillionVnd(otherAmt)}${otherPct !== null ? ` (${otherPct}%)` : ""}`
                : "—"}
            </p>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
