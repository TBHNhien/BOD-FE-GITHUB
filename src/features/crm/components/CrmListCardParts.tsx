"use client";

import { formatUserDisplayName, type UserSalutation } from "@/shared/types/user-salutation";

import type { ReactNode } from "react";
import {
  BriefcaseBusiness,
  Building2,
  FolderKanban,
  Layers,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, TruncatedText, UserAvatar } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { getUserAvatarUrl } from "@/shared/utils/user-avatar";
import {
  CRM_OPEN_STAGES,
  CRM_STAGE_TONE,
  resolveCrmProgressStepIndex,
} from "../constants/crm.constants";
import type { CrmLeadNeedType, CrmPipelineStage } from "../types/crm.type";

/** Cùng icon với phân hệ tương ứng trên thanh menu. */
const NEED_ICON: Record<CrmLeadNeedType, LucideIcon> = {
  PROJECT: FolderKanban,
  SAAS: Layers,
  DIGITAL_TRANSFORMATION: Building2,
  OTHER: BriefcaseBusiness,
};

/** Thẻ hiện lần lượt trái → phải, trên → dưới (dùng kèm `ds-reveal-card`); từ thẻ thứ 10 hiện cùng lúc để trang dài không phải chờ. */
export const getCardRevealStyle = (index: number) => ({
  animationDelay: `${Math.min(index, 9) * 75}ms`,
  animationDuration: "480ms",
});

/** Đầu thẻ danh sách CRM: icon loại nhu cầu + tên + khách hàng (Chuyển Đổi Số là địa phương nên dùng icon địa điểm). */
export const CrmCardHeading = ({
  need,
  name,
  company,
  onOpen,
}: {
  need: CrmLeadNeedType | null;
  name: string;
  company?: string | null;
  /** Có giá trị thì tên là nút mở chi tiết (thẻ không tự bọc trong nút / liên kết). */
  onOpen?: () => void;
}) => {
  const Icon = NEED_ICON[need ?? "OTHER"];
  const CompanyIcon = need === "DIGITAL_TRANSFORMATION" ? MapPin : Building2;
  const title = (
    <TruncatedText
      text={name}
      lines={2}
      className="text-foreground text-base leading-snug font-bold tracking-tight"
    />
  );
  return (
    <div className="flex min-w-0 flex-1 items-start gap-3">
      <Icon
        className="text-muted-foreground mt-0.5 size-6 shrink-0"
        strokeWidth={1.75}
        aria-hidden
      />
      <div className="min-w-0 flex-1 space-y-1">
        {onOpen ? (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onOpen();
            }}
            className="focus-visible:ring-ring block max-w-full cursor-pointer rounded-sm text-left outline-none focus-visible:ring-2"
          >
            {title}
          </button>
        ) : (
          title
        )}
        {company && (
          <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-medium">
            <CompanyIcon className="size-3.5 shrink-0" aria-hidden />
            <TruncatedText text={company} lines={1} className="min-w-0" />
          </div>
        )}
      </div>
    </div>
  );
};

/** Chân thẻ danh sách CRM: người phụ trách bên trái, thông tin phụ bên phải; luôn nằm sát đáy thẻ. */
export const CrmCardFooter = ({
  owner: { ownerUserId, ownerName, ownerAvatarFileId, ownerSalutation },
  children,
}: {
  owner: {
    ownerUserId?: number | null;
    ownerName: string | null;
    ownerSalutation?: UserSalutation | null;
    ownerAvatarFileId?: number | null;
  };
  children?: ReactNode;
}) => {
  const t = useTranslations("crm");
  return (
    <div className="border-border/70 mt-auto flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-3 text-xs">
      {ownerName ? (
        <div className="flex min-w-0 items-center gap-2">
          <UserAvatar
            name={ownerName}
            src={getUserAvatarUrl(ownerUserId, ownerAvatarFileId)}
            salutation={ownerSalutation}
          />
          <span className="sr-only">{t("leads.fields.owner")}:</span>
          <TruncatedText
            text={formatUserDisplayName({ fullName: ownerName, salutation: ownerSalutation })}
            lines={1}
            className="text-foreground font-semibold"
          />
        </div>
      ) : (
        <span className="text-muted-foreground">{t("common.noOwner")}</span>
      )}
      {children}
    </div>
  );
};

/** Số chính của thẻ Opty / Won. Chưa nhập giá trị thì hiện chữ mờ thay cho "0 đ". */
export const CrmCardValue = ({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?: "default" | "success";
}) => {
  const t = useTranslations("crm");
  return (
    <div className="shrink-0 space-y-0.5 @min-[28rem]:text-right">
      {value > 0 ? (
        <>
          <p className="text-muted-foreground text-xs">{label}</p>
          <p
            className={cn(
              "text-xl leading-tight font-extrabold tracking-tight tabular-nums",
              tone === "success" ? "text-success" : "text-foreground",
            )}
          >
            {formatVndCurrency(value)}
          </p>
        </>
      ) : (
        <p className="text-muted-foreground text-xs">{t("opportunities.noValue")}</p>
      )}
    </div>
  );
};

/** Giai đoạn của Opty: nhãn màu; còn mở thì thêm thanh 4 đoạn + xác suất (đã đóng luôn 100% hoặc 0% nên bỏ). */
export const CrmStageRow = ({
  stage,
  probability,
}: {
  stage: CrmPipelineStage;
  probability: number;
}) => {
  const t = useTranslations("crm");
  const isClosed = stage === "CLOSED_WON" || stage === "CLOSED_LOST";
  const currentIndex = resolveCrmProgressStepIndex(stage);
  return (
    <div className="flex min-h-6 w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
      <StatusBadge tone={CRM_STAGE_TONE[stage]} className="whitespace-nowrap">
        {t(`enums.stage.${stage}`)}
      </StatusBadge>
      {!isClosed && (
        <div className="flex items-center gap-3">
          <div aria-hidden className="grid w-28 grid-cols-4 gap-1">
            {CRM_OPEN_STAGES.map((step, index) => (
              <span
                key={step}
                className={cn(
                  "h-1.5 rounded-full",
                  index <= currentIndex ? "bg-primary" : "bg-muted-foreground/20",
                )}
              />
            ))}
          </div>
          <span className="text-muted-foreground tabular-nums">
            {t("opportunities.probabilityShort", { value: probability })}
          </span>
        </div>
      )}
    </div>
  );
};
