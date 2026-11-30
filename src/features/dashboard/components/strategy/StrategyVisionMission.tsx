"use client";

import type { ReactNode } from "react";
import { Eye, Target } from "lucide-react";
import { useTranslations } from "next-intl";
import { TitlePill, type TitlePillTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

interface StrategyVisionMissionProps {
  vision: string;
  mission: string;
}

/**
 * Núi thật phủ mây + cờ cắm trên đỉnh. Ảnh: "Mountains covered with green plants" — Tim Gouw, Pexels
 * (giấy phép Pexels, miễn phí dùng thương mại, không bắt buộc ghi nguồn). Lớp dưới là ảnh có mặt nạ
 * radial làm mờ dần các cạnh để hoà vào nền card (`saturate-150` cho xanh đậm hơn); lớp trên là cờ vẽ SVG
 * cùng viewBox, đặt đúng toạ độ đỉnh (610,168) và không bị mặt nạ làm mờ.
 */
const MountainFlagArt = () => (
  <div className="relative" aria-hidden="true">
    <svg
      viewBox="280 90 620 440"
      preserveAspectRatio="xMidYMid slice"
      className="block h-auto w-full [mask-image:radial-gradient(ellipse_60%_62%_at_50%_58%,black_42%,transparent_100%)]"
    >
      <image
        href="/images/overview/vision-mountain.jpg"
        width="900"
        height="601"
        className="saturate-150"
      />
    </svg>
    <svg
      viewBox="280 90 620 440"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <line
        x1="610"
        y1="170"
        x2="610"
        y2="104"
        stroke="var(--foreground)"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <polygon points="610,104 664,120 610,138" fill="var(--primary)" />
    </svg>
  </div>
);

/**
 * Bia bắn cung vòng cam–trắng, mũi tên cắm hồng tâm có cánh lông cam (bám bố cục ảnh 2-TQ).
 * Chỉ dùng token màu của dự án.
 */
const TargetArrowArt = () => (
  <svg viewBox="0 0 240 150" aria-hidden="true" className="h-auto w-full">
    <ellipse cx="106" cy="138" rx="58" ry="7" fill="var(--foreground)" opacity="0.12" />
    <circle cx="106" cy="80" r="62" fill="var(--chart-3)" />
    <circle cx="106" cy="80" r="47" fill="var(--card)" />
    <circle cx="106" cy="80" r="33" fill="var(--chart-3)" />
    <circle cx="106" cy="80" r="19" fill="var(--card)" />
    <circle cx="106" cy="80" r="9" fill="var(--chart-3)" />
    <path
      d="M44 62 A62 62 0 0 1 106 18"
      fill="none"
      stroke="var(--card)"
      strokeWidth="3"
      strokeLinecap="round"
      opacity="0.55"
    />
    <line
      x1="106"
      y1="80"
      x2="206"
      y2="18"
      stroke="var(--foreground)"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity="0.8"
    />
    <polygon points="206,18 186,16 194,30" fill="var(--chart-3)" />
    <polygon points="206,18 220,34 204,32" fill="var(--chart-3)" />
    <polygon points="192,26 174,28 182,40" fill="var(--chart-2)" />
    <polygon points="212,6 226,22 214,20" fill="var(--chart-2)" />
  </svg>
);

interface HeroCardProps {
  icon: ReactNode;
  title: string;
  text: string;
  art: ReactNode;
  /** Vị trí hình minh hoạ: `start` = bên trái (Tầm nhìn), `end` = bên phải (Sứ mệnh) như ảnh 2-TQ. */
  artSide: "start" | "end";
  /** Tông viên thuốc tiêu đề: xanh cho Tầm nhìn, cam cho Sứ mệnh. */
  tone: TitlePillTone;
  className: string;
}

const HeroCard = ({ icon, title, text, art, artSide, tone, className }: HeroCardProps) => (
  <section
    data-mock
    className={cn("border-warning/60 rounded-2xl border border-dashed p-6 shadow-2xs", className)}
  >
    <div
      className={cn(
        "grid grid-cols-1 items-center gap-4",
        artSide === "start" ? "sm:grid-cols-[200px_1fr]" : "sm:grid-cols-[1fr_200px]",
      )}
    >
      <div className={cn("space-y-3", artSide === "start" && "sm:order-2")}>
        <TitlePill tone={tone} className="gap-2">
          {icon}
          {title}
        </TitlePill>
        <p className="text-foreground text-sm leading-relaxed">{text}</p>
      </div>
      <div className={cn("mx-auto w-full max-w-[200px]", artSide === "start" && "sm:order-1")}>
        {art}
      </div>
    </div>
  </section>
);

export const StrategyVisionMission = ({ vision, mission }: StrategyVisionMissionProps) => {
  const t = useTranslations("overview.strategy");

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <HeroCard
        icon={<Eye className="size-4" />}
        title={t("vision")}
        text={vision}
        art={<MountainFlagArt />}
        artSide="start"
        tone="primary"
        className="from-accent via-card to-card bg-linear-to-br"
      />
      <HeroCard
        icon={<Target className="size-4" />}
        title={t("mission")}
        text={mission}
        art={<TargetArrowArt />}
        artSide="end"
        tone="warning"
        className="from-warning-soft via-card to-card bg-linear-to-br"
      />
    </div>
  );
};
