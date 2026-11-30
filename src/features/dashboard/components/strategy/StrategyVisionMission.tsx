"use client";

import type { ReactNode } from "react";
import { Eye, Target } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";

interface StrategyVisionMissionProps {
  vision: string;
  mission: string;
}

/** Núi + cờ trên đỉnh: hình ẩn dụ "tầm nhìn". Chỉ dùng token màu của dự án. */
const MountainFlagArt = () => (
  <svg viewBox="0 0 240 150" aria-hidden="true" className="h-auto w-full">
    <circle cx="188" cy="38" r="20" fill="var(--chart-2)" opacity="0.55" />
    <ellipse cx="60" cy="40" rx="26" ry="8" fill="var(--card)" opacity="0.85" />
    <ellipse cx="80" cy="34" rx="18" ry="7" fill="var(--card)" opacity="0.85" />
    <polygon points="0,150 70,62 120,150" fill="var(--chart-1)" opacity="0.28" />
    <polygon points="90,150 170,52 240,150" fill="var(--chart-1)" opacity="0.5" />
    <polygon points="30,150 120,28 210,150" fill="var(--chart-1)" opacity="0.85" />
    <polygon points="120,28 104,52 114,48 120,56 127,48 137,52" fill="var(--card)" opacity="0.95" />
    <line
      x1="120"
      y1="28"
      x2="120"
      y2="4"
      stroke="var(--foreground)"
      strokeWidth="2"
      opacity="0.7"
    />
    <polygon points="120,4 148,12 120,20" fill="var(--brand)" />
    <polygon points="0,150 240,150 240,138 150,128 90,140 0,132" fill="var(--chart-1)" />
  </svg>
);

/** Bia bắn cung có mũi tên cắm vào hồng tâm: hình ẩn dụ "sứ mệnh". */
const TargetArrowArt = () => (
  <svg viewBox="0 0 240 150" aria-hidden="true" className="h-auto w-full">
    <circle cx="112" cy="84" r="62" fill="var(--brand)" opacity="0.18" />
    <circle
      cx="112"
      cy="84"
      r="62"
      fill="none"
      stroke="var(--brand)"
      strokeWidth="2"
      opacity="0.6"
    />
    <circle cx="112" cy="84" r="46" fill="var(--card)" />
    <circle
      cx="112"
      cy="84"
      r="46"
      fill="none"
      stroke="var(--brand)"
      strokeWidth="2"
      opacity="0.7"
    />
    <circle cx="112" cy="84" r="30" fill="var(--brand)" opacity="0.4" />
    <circle cx="112" cy="84" r="14" fill="var(--card)" />
    <circle cx="112" cy="84" r="7" fill="var(--brand)" />
    <line
      x1="112"
      y1="84"
      x2="204"
      y2="18"
      stroke="var(--foreground)"
      strokeWidth="3"
      strokeLinecap="round"
      opacity="0.75"
    />
    <polygon points="204,18 188,18 196,30" fill="var(--chart-2)" />
    <polygon points="204,18 218,26 206,34" fill="var(--chart-2)" />
    <polygon points="190,32 176,30 182,42" fill="var(--chart-3)" />
  </svg>
);

interface HeroCardProps {
  icon: ReactNode;
  title: string;
  text: string;
  art: ReactNode;
  className: string;
}

const HeroCard = ({ icon, title, text, art, className }: HeroCardProps) => (
  <section
    data-mock
    className={cn("border-warning/60 rounded-2xl border border-dashed p-6 shadow-2xs", className)}
  >
    <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_190px]">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="bg-card text-primary flex size-9 items-center justify-center rounded-full shadow-2xs">
            {icon}
          </span>
          <h2 className="text-foreground text-base font-bold tracking-tight">{title}</h2>
        </div>
        <p className="text-foreground text-sm leading-relaxed">{text}</p>
      </div>
      <div className="mx-auto w-full max-w-[190px]">{art}</div>
    </div>
  </section>
);

export const StrategyVisionMission = ({ vision, mission }: StrategyVisionMissionProps) => {
  const t = useTranslations("overview.strategy");

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <HeroCard
        icon={<Eye className="size-5" />}
        title={t("vision")}
        text={vision}
        art={<MountainFlagArt />}
        className="from-accent via-card to-card bg-linear-to-br"
      />
      <HeroCard
        icon={<Target className="size-5" />}
        title={t("mission")}
        text={mission}
        art={<TargetArrowArt />}
        className="from-warning-soft via-card to-card bg-linear-to-br"
      />
    </div>
  );
};
