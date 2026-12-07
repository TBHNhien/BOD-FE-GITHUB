import dayjs from "dayjs";
import { getRandomItem, randomInt, uniqueSuffix } from "@/shared/utils/autofill.utils";
import { todayInBusinessZone, URL_DATE_FORMAT } from "@/shared/utils/date.utils";
import { PROJECT_PHASE_STATUS } from "../constants/project.constants";
import {
  SOW_NO_BASIS_ADDENDUM,
  type AcceptanceFormValues,
  type AddendumFormValues,
  type SowFormValues,
} from "../schemas/project-dossier.schema";
import type {
  ContractFormValues,
  PhaseFinanceFormValues,
  PhaseFormValues,
  ProgressFormValues,
} from "../schemas/project.schema";
import type { ProjectPhase } from "../types/project.type";

const ADDENDUM_TITLES = [
  "Bổ sung phân hệ báo cáo quản trị",
  "Điều chỉnh phạm vi tích hợp hệ thống",
  "Gia hạn thời gian triển khai",
  "Bổ sung dịch vụ đào tạo người dùng",
] as const;

const SOW_NAMES = [
  "Phân tích & thiết kế nghiệp vụ",
  "Phát triển phân hệ cốt lõi",
  "Tích hợp hệ thống bên thứ ba",
  "Kiểm thử & bàn giao",
] as const;

export const buildContractAutofillValues = (projectName: string): ContractFormValues => {
  const suffix = uniqueSuffix();
  return {
    contractNumber: `HD-${suffix}`,
    name: projectName.trim() || "Hợp đồng triển khai",
    description: "Hợp đồng mẫu để kiểm tra giá trị.",
    contractValue: "1500000000",
    taxAmount: "0",
    currency: "VND",
    status: "DRAFT",
    signedDate: "",
    effectiveDate: "",
    expiryDate: "",
    paymentTerms: "Thanh toán theo đợt bàn giao.",
    notes: "",
  };
};

export const buildPhaseAutofillValues = (): PhaseFormValues => {
  const start = dayjs().startOf("month");
  return {
    name: "Triển khai website",
    status: PROJECT_PHASE_STATUS.IN_PROGRESS,
    contractValue: "500000000",
    revenue: "350000000",
    actualCost: "220000000",
    actualStartDate: start.date(15).format(URL_DATE_FORMAT),
    actualEndDate: "",
    acceptedDate: "",
    monthlyCash: [
      {
        month: start.format("YYYY-MM"),
        receivedAmount: "100000000",
        paidAmount: "80000000",
      },
    ],
  };
};

export const buildPhaseFinanceAutofillValues = (): PhaseFinanceFormValues => ({
  reportDate: todayInBusinessZone(),
  budgetCost: "1000000000",
  actualCostCumulative: "900000000",
  estimatedRemainingCost: "100000000",
  recognizedRevenueCumulative: "1500000000",
  receivedAmountCumulative: "500000000",
  paidCostCumulative: "900000000",
  expectedPaymentDate: dayjs().endOf("year").format(URL_DATE_FORMAT),
  expectedPaymentAmount: "1000000000",
  notes: "Số liệu mẫu.",
});

export const buildProgressAutofillValues = (): ProgressFormValues => ({
  progressPercent: 30,
  scheduleStatus: "ON_TRACK",
  summary: "Đã chốt phạm vi và đang triển khai.",
  blockers: "",
});

export const buildAddendumAutofillValues = (): AddendumFormValues => {
  const suffix = uniqueSuffix();
  return {
    number: `PL-${suffix}`,
    name: getRandomItem(ADDENDUM_TITLES),
    changeSummary: "Bổ sung tích hợp và điều chỉnh giá trị hợp đồng (bản ghi mẫu local).",
    summary: "Khách hàng đề nghị điều chỉnh phạm vi so với hợp đồng gốc.",
    affectsValue: true,
    valueDelta: String(randomInt(1, 40) * 10_000_000),
    effectiveDate: new Date().toISOString().slice(0, 10),
    newExpiryDate: "",
  };
};

export const buildSowAutofillValues = (phases: readonly ProjectPhase[]): SowFormValues => {
  const suffix = uniqueSuffix();
  const phase = phases.length > 0 ? getRandomItem(phases) : null;
  const name = getRandomItem(SOW_NAMES);
  return {
    number: "",
    name: `${name} ${suffix}`,
    summary: "Bản ghi mẫu local.",
    scopeText: "Phạm vi mẫu: khảo sát, thiết kế, triển khai và nghiệm thu theo kế hoạch.",
    deliverablesText: "Tài liệu thiết kế, mã nguồn, báo cáo kiểm thử.",
    acceptanceCriteriaText: "Các hạng mục được kiểm tra đạt theo danh sách bàn giao.",
    outOfScopeText: "",
    customerResponsibilitiesText: "",
    plannedStartDate: todayInBusinessZone(),
    plannedEndDate: "",
    basisAddendumId: SOW_NO_BASIS_ADDENDUM,
    phaseIds: phase ? [phase.id] : [],
    phaseNotes: {},
  };
};

export const buildAcceptanceAutofillValues = (
  phases: readonly ProjectPhase[],
): AcceptanceFormValues => {
  const suffix = uniqueSuffix();
  const phase = phases.length > 0 ? getRandomItem(phases) : null;
  return {
    number: `BBNT-${suffix}`,
    name: `Biên bản nghiệm thu ${suffix}`,
    acceptanceDate: todayInBusinessZone(),
    resultSummary: "Các hạng mục đạt yêu cầu theo tiêu chí đã thống nhất.",
    basisAddendumIds: [],
    phases: [
      {
        phaseId: phase ? String(phase.id) : "",
        acceptedContent: "Nghiệm thu các hạng mục đã bàn giao trong giai đoạn.",
        valueKind: "MONETARY",
        acceptedValue: String(randomInt(1, 30) * 10_000_000),
        completesPhaseScope: false,
        remainingIssues: "",
        issueDueDate: "",
        sowVersionIds: [],
      },
    ],
  };
};
