"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  CalendarClock,
  FilePenLine,
  HandCoins,
  Landmark,
  Layers,
  Scale,
  Users,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  SettingsSectionPage,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useConfirm,
} from "@/shared/components";
import type { PolicyCode } from "@/shared/config/policies";
import { AccountingTab } from "../components/AccountingTab";
import { DataEntryHeaderActions } from "../components/DataEntryHeaderActions";
import { FinanceTab } from "../components/FinanceTab";
import { HrTab } from "../components/HrTab";
import { PaymentMilestonesTab } from "../components/PaymentMilestonesTab";
import { PlannedExpensesTab } from "../components/PlannedExpensesTab";
import { SaasTab } from "../components/SaasTab";
import { TabStatusDot } from "../components/TabStatusDot";
import { YearMonthOverviewStrip } from "../components/YearMonthOverviewStrip";
import { isDataEntryTab, MONTHLY_FORM_TABS } from "../constants/data-entry.constants";
import { dataEntryQueries } from "../queries/data-entry.queries";
import type {
  ActiveTabController,
  DataEntryTabKey,
  TabCompletionStatus,
} from "../types/data-entry.type";
import {
  getDefaultEntryMonth,
  normalizeEntryMonth,
  parseYearMonth,
} from "../utils/data-entry.utils";

interface TabPolicy {
  create: PolicyCode;
  update: PolicyCode;
  delete: PolicyCode;
}

const MONTHLY_POLICY: TabPolicy = {
  create: "MonthlyMetric.Update",
  update: "MonthlyMetric.Update",
  delete: "MonthlyMetric.Update",
};

/** Quyền BE của từng tab: ba tab số theo tháng dùng chung `MonthlyMetric.Update`. */
const TAB_POLICIES: Record<DataEntryTabKey, TabPolicy> = {
  finance: MONTHLY_POLICY,
  accounting: MONTHLY_POLICY,
  hr: MONTHLY_POLICY,
  "planned-expenses": {
    create: "PlannedExpense.Create",
    update: "PlannedExpense.Update",
    delete: "PlannedExpense.Delete",
  },
  "payment-milestones": {
    create: "PaymentMilestone.Create",
    update: "PaymentMilestone.Update",
    delete: "PaymentMilestone.Delete",
  },
  saas: {
    create: "SaasSubscription.Create",
    update: "SaasSubscription.Update",
    delete: "SaasSubscription.Delete",
  },
};

const queryParsers = {
  month: parseAsString.withDefault(getDefaultEntryMonth()),
  tab: parseAsString.withDefault("finance"),
};

/**
 * Màn Nhập số liệu (phân hệ 1) — nhập tay theo tháng cho Tài chính, Kế toán, Dự chi,
 * Thu tiền, Nhân sự và SaaS, tối ưu thao tác bàn phím và bảo vệ dữ liệu chưa lưu.
 */
export const DataEntryView = () => {
  const t = useTranslations("dataEntry");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const [params, setParams] = useQueryStates(queryParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const selectedMonth = normalizeEntryMonth(params.month);
  const activeTab: DataEntryTabKey = isDataEntryTab(params.tab) ? params.tab : "finance";
  const { year } = parseYearMonth(selectedMonth);

  // Quyền thật của BE theo từng tab. `CompanyExpense.*` chỉ còn là đường lùi khi BE chưa triển khai
  // các quyền mới (lúc đó màn chạy bằng dữ liệu tạm); BE vẫn là nơi chặn cuối cùng.
  const tabPolicy = TAB_POLICIES[activeTab];
  const canCreate = can(tabPolicy.create) || can("CompanyExpense.Create");
  const canUpdate = can(tabPolicy.update) || can("CompanyExpense.Update");
  const canDelete = can(tabPolicy.delete) || can("CompanyExpense.Delete");
  const canWrite = canCreate || canUpdate;

  const isMonthlyFormTab = MONTHLY_FORM_TABS.has(activeTab);

  const [controller, setController] = useState<ActiveTabController | null>(null);
  const [listTabDirty, setListTabDirty] = useState(false);

  const controllerRef = useRef<ActiveTabController | null>(null);
  useEffect(() => {
    controllerRef.current = controller;
  }, [controller]);

  const handleRegisterController = useCallback((next: ActiveTabController | null) => {
    setController(next);
  }, []);

  const isUnsaved = isMonthlyFormTab ? Boolean(controller?.isDirty) : listTabDirty;

  // Chặn tắt/tải lại trình duyệt khi còn số liệu chưa lưu.
  useEffect(() => {
    if (!isUnsaved) return;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isUnsaved]);

  // Phím tắt toàn cục Ctrl+S / Cmd+S để lưu form theo tháng.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "s") return;
      if (event.altKey || event.shiftKey) return;
      if (!isMonthlyFormTab || !canWrite) return;
      event.preventDefault();
      const ctrl = controllerRef.current;
      if (ctrl && !ctrl.isSaving) {
        ctrl.save();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canWrite, isMonthlyFormTab]);

  const guardUnsaved = (proceed: () => void) => {
    if (!isUnsaved) {
      proceed();
      return;
    }
    confirmDestructive({
      title: t("discardTitle"),
      description: t("discardDescription"),
      confirmText: t("discardConfirm"),
      cancelText: t("stayHere"),
      onConfirm: () => {
        setListTabDirty(false);
        setController(null);
        proceed();
      },
    });
  };

  const handleChangeMonth = (nextMonth: string) => {
    if (nextMonth === selectedMonth) return;
    guardUnsaved(() => {
      void setParams({ month: nextMonth });
    });
  };

  const handleChangeTab = (nextTab: string) => {
    if (!isDataEntryTab(nextTab) || nextTab === activeTab) return;
    guardUnsaved(() => {
      setController(null);
      setListTabDirty(false);
      void setParams({ tab: nextTab });
    });
  };

  const statusQuery = useQuery(dataEntryQueries.status(selectedMonth, year));
  const tabStatus = statusQuery.data?.monthStatus;

  const statusFor = (key: DataEntryTabKey): TabCompletionStatus => {
    if (!tabStatus) return "empty";
    switch (key) {
      case "finance":
        return tabStatus.finance;
      case "accounting":
        return tabStatus.accounting;
      case "planned-expenses":
        return tabStatus.plannedExpenses;
      case "payment-milestones":
        return tabStatus.paymentMilestones;
      case "hr":
        return tabStatus.hr;
      case "saas":
        return tabStatus.saas;
    }
  };

  return (
    <SettingsSectionPage
      actions={
        <DataEntryHeaderActions
          month={selectedMonth}
          isMonthlyFormTab={isMonthlyFormTab}
          canWrite={canWrite}
          controller={controller}
          onChangeMonth={handleChangeMonth}
        />
      }
    >
      <div className="space-y-5">
        <div className="flex items-center gap-2">
          <FilePenLine className="text-primary size-4" aria-hidden />
          <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
        </div>

        <YearMonthOverviewStrip
          selectedMonth={selectedMonth}
          statusData={statusQuery.data}
          onSelectMonth={handleChangeMonth}
        />

        <Tabs value={activeTab} onValueChange={handleChangeTab} className="space-y-5">
          <TabsList>
            <TabsTrigger value="finance">
              <Landmark aria-hidden />
              <span>{t("tabs.finance")}</span>
              <TabStatusDot status={statusFor("finance")} inverted={activeTab === "finance"} />
            </TabsTrigger>
            <TabsTrigger value="accounting">
              <Scale aria-hidden />
              <span>{t("tabs.accounting")}</span>
              <TabStatusDot
                status={statusFor("accounting")}
                inverted={activeTab === "accounting"}
              />
            </TabsTrigger>
            <TabsTrigger value="planned-expenses">
              <CalendarClock aria-hidden />
              <span>{t("tabs.plannedExpenses")}</span>
              <TabStatusDot
                status={statusFor("planned-expenses")}
                inverted={activeTab === "planned-expenses"}
              />
            </TabsTrigger>
            <TabsTrigger value="payment-milestones">
              <HandCoins aria-hidden />
              <span>{t("tabs.paymentMilestones")}</span>
              <TabStatusDot
                status={statusFor("payment-milestones")}
                inverted={activeTab === "payment-milestones"}
              />
            </TabsTrigger>
            <TabsTrigger value="hr">
              <Users aria-hidden />
              <span>{t("tabs.hr")}</span>
              <TabStatusDot status={statusFor("hr")} inverted={activeTab === "hr"} />
            </TabsTrigger>
            <TabsTrigger value="saas">
              <Layers aria-hidden />
              <span>{t("tabs.saas")}</span>
              <TabStatusDot status={statusFor("saas")} inverted={activeTab === "saas"} />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="finance">
            {activeTab === "finance" && (
              <FinanceTab
                month={selectedMonth}
                canWrite={canWrite}
                onRegisterController={handleRegisterController}
              />
            )}
          </TabsContent>

          <TabsContent value="accounting">
            {activeTab === "accounting" && (
              <AccountingTab
                month={selectedMonth}
                canWrite={canWrite}
                onRegisterController={handleRegisterController}
              />
            )}
          </TabsContent>

          <TabsContent value="planned-expenses">
            {activeTab === "planned-expenses" && (
              <PlannedExpensesTab
                month={selectedMonth}
                canCreate={canCreate}
                canUpdate={canUpdate}
                canDelete={canDelete}
                onDirtyChange={setListTabDirty}
              />
            )}
          </TabsContent>

          <TabsContent value="payment-milestones">
            {activeTab === "payment-milestones" && (
              <PaymentMilestonesTab
                month={selectedMonth}
                canCreate={canCreate}
                canUpdate={canUpdate}
                canDelete={canDelete}
                onDirtyChange={setListTabDirty}
              />
            )}
          </TabsContent>

          <TabsContent value="hr">
            {activeTab === "hr" && (
              <HrTab
                month={selectedMonth}
                canWrite={canWrite}
                onRegisterController={handleRegisterController}
              />
            )}
          </TabsContent>

          <TabsContent value="saas">
            {activeTab === "saas" && (
              <SaasTab
                month={selectedMonth}
                canCreate={canCreate}
                canUpdate={canUpdate}
                canDelete={canDelete}
                onRegisterController={handleRegisterController}
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </SettingsSectionPage>
  );
};
