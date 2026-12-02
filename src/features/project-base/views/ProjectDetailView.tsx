"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Layers,
  UserRound,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  DashboardSkeleton,
  ErrorState,
  FilterPillSelect,
  Page,
  SectionCard,
  StatusBadge,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  CustomerSection,
  ProjectFinanceSection,
  ProjectPaymentSection,
  ProjectTeamSection,
  STATUS_TONE,
} from "../components/ProjectDetailSections";
import { pbQueries } from "../queries/project-base.queries";

/** 2.2 Chi tiết dự án (Project Detail 360) — ảnh 2-project, 01/12/2026. Dữ liệu mẫu, BE chưa có API. */
export const ProjectDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const t = useTranslations("projectBase.detail");
  const tStatus = useTranslations("projectBase.status");
  const query = useQuery(pbQueries.detail(id));
  const detail = query.data;

  const siblings = detail?.siblings ?? [];
  const index = siblings.findIndex((s) => s.id === id);
  const go = (offset: number) => {
    const target = siblings[index + offset];
    if (target) router.push(PATHS.PROJECT_BASE.DETAIL(target.id));
  };

  return (
    <Page
      title={t("title")}
      subtitle={t("subtitle")}
      breadcrumb={[
        { label: t("backToPortfolio"), href: PATHS.PROJECT_BASE.PORTFOLIO },
        { label: detail?.code ?? id },
      ]}
      actions={
        Boolean(detail) && (
          <div className="flex flex-wrap items-center gap-2">
            <FilterPillSelect
              icon={Layers}
              label={t("pick")}
              value={id}
              options={siblings.map((s) => ({ value: s.id, label: s.name }))}
              onChange={(next) => router.push(PATHS.PROJECT_BASE.DETAIL(next))}
            />
            <div className="inline-flex items-center gap-2">
              <AppButton
                variant="outline"
                size="icon"
                aria-label={t("prev")}
                disabled={index <= 0}
                onClick={() => go(-1)}
              >
                <ChevronLeft className="size-4" />
              </AppButton>
              <AppButton
                variant="outline"
                size="icon"
                aria-label={t("next")}
                disabled={index < 0 || index >= siblings.length - 1}
                onClick={() => go(1)}
              >
                <ChevronRight className="size-4" />
              </AppButton>
            </div>
          </div>
        )
      }
    >
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(detail) && (
        <div className="space-y-5">
          <SectionCard mock title={detail!.name} titleIcon={Layers} titlePill={false}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted-foreground flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 aria-hidden className="text-primary size-4" />
                  {t("head.client", { value: detail!.client })}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <CalendarDays aria-hidden className="text-primary size-4" />
                  {t("head.days", {
                    start: detail!.start,
                    end: detail!.end,
                    days: detail!.days,
                  })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers aria-hidden className="text-primary size-4" />
                  {t("head.type", { value: t(`types.${detail!.type}`) })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UserRound aria-hidden className="text-primary size-4" />
                  {t("head.pm", { value: detail!.pm })}
                </span>
              </p>
              <StatusBadge tone={STATUS_TONE[detail!.status]} dot className="px-4 py-1.5 text-sm">
                {tStatus(detail!.status)}
              </StatusBadge>
            </div>
          </SectionCard>

          <CustomerSection detail={detail!} />
          <ProjectTeamSection detail={detail!} />
          <ProjectFinanceSection detail={detail!} />
          <ProjectPaymentSection detail={detail!} />
        </div>
      )}
    </Page>
  );
};
