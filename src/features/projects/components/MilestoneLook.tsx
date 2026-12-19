import {
  BadgeCheck,
  BriefcaseBusiness,
  FileSignature,
  Handshake,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type {
  PROJECT_MILESTONE_KEY,
  PROJECT_MILESTONE_STATUS_KEY,
} from "../types/project-dossier.type";

/**
 * Giao diện Tiến Trình 5 mốc dùng chung cho trang 2.2 Chi Tiết Dự Án (chỉ đọc) và form nhập
 * Quản Lý Dự Án (sửa được) — đổi ở đây là cả hai nơi đổi theo.
 */
export type MilestoneKey = (typeof PROJECT_MILESTONE_KEY)[keyof typeof PROJECT_MILESTONE_KEY];

/** `done` = Hoàn Thành · `current` = Đang Thực Hiện · `pending` = Chưa Bắt Đầu. */
export type MilestoneState =
  (typeof PROJECT_MILESTONE_STATUS_KEY)[keyof typeof PROJECT_MILESTONE_STATUS_KEY];

/** Biểu tượng kinh doanh + màu riêng của từng mốc (thiết kế BOD 17/12) — màu theo mốc, trạng thái nằm ở nhãn. */
export const MILESTONE_LOOK: Record<
  MilestoneKey,
  { icon: LucideIcon; circle: string; tone: string }
> = {
  kickoff: {
    icon: Handshake,
    circle: "border-chart-4/50 bg-chart-4/10 ring-chart-4/8",
    tone: "text-chart-4",
  },
  finalRequirement: {
    icon: FileSignature,
    circle: "border-chart-5/50 bg-chart-5/10 ring-chart-5/8",
    tone: "text-chart-5",
  },
  develop: {
    icon: BriefcaseBusiness,
    circle: "border-chart-7/50 bg-chart-7/10 ring-chart-7/8",
    tone: "text-chart-7",
  },
  uat: {
    icon: BadgeCheck,
    circle: "border-chart-2/60 bg-chart-2/12 ring-chart-2/10",
    tone: "text-warning",
  },
  golive: {
    icon: Trophy,
    circle: "border-chart-1/50 bg-chart-1/10 ring-chart-1/8",
    tone: "text-chart-1",
  },
};

export const MILESTONE_CARD_CLASS: Record<MilestoneState, string> = {
  done: "border-success/50",
  current: "border-success/50",
  pending: "border-border",
};

/** Vòng số 01–05 trên thanh tiến trình. */
export const MILESTONE_MARKER_CLASS: Record<MilestoneState, string> = {
  done: "border-success bg-success text-background",
  current: "border-success bg-success text-background",
  pending: "border-muted-foreground/40 bg-card text-muted-foreground",
};

/** Đoạn nối dẫn vào một mốc: đã tới (Hoàn Thành / Đang Thực Hiện) = xanh lá nét liền · Chưa Bắt Đầu = xám nét đứt. */
export const MILESTONE_LINE_CLASS: Record<MilestoneState, string> = {
  done: "border-success border-solid",
  current: "border-success border-solid",
  pending: "border-muted-foreground/40 border-dashed",
};

export const MILESTONE_BADGE_TONE: Record<MilestoneState, StatusTone> = {
  done: "success",
  current: "info",
  pending: "neutral",
};

/** Hàng vòng số của một mốc: nửa trái = đoạn dẫn vào mốc này, nửa phải = đoạn dẫn vào mốc sau. */
export const MilestoneMarkerRow = ({
  index,
  state,
  nextState,
}: {
  index: number;
  state: MilestoneState;
  /** `undefined` = mốc cuối, không vẽ đoạn nối bên phải. */
  nextState?: MilestoneState;
}) => (
  <div aria-hidden className="flex items-center">
    <span
      className={cn("flex-1 border-t-2", index === 0 ? "invisible" : MILESTONE_LINE_CLASS[state])}
    />
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold tabular-nums",
        MILESTONE_MARKER_CLASS[state],
      )}
    >
      {String(index + 1).padStart(2, "0")}
    </span>
    <span
      className={cn("flex-1 border-t-2", nextState ? MILESTONE_LINE_CLASS[nextState] : "invisible")}
    />
  </div>
);

/** Vòng biểu tượng màu của mốc. */
export const MilestoneIcon = ({
  milestoneKey,
  size = "md",
}: {
  milestoneKey: MilestoneKey;
  /** `sm` = thẻ mốc gọn ở Tiến Trình trang 360. */
  size?: "sm" | "md";
}) => {
  const look = MILESTONE_LOOK[milestoneKey];
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full border-2",
        size === "sm" ? "size-10 ring-2" : "size-16 ring-4",
        look.circle,
      )}
    >
      <look.icon className={cn(size === "sm" ? "size-5" : "size-7", look.tone)} strokeWidth={1.6} />
    </span>
  );
};
