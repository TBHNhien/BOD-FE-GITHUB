import dayjs from "dayjs";
import { URL_DATE_FORMAT } from "@/shared/utils/date.utils";
import { getRandomItem, randomInt, uniqueSuffix } from "@/shared/utils/autofill.utils";
import { PROJECT_FORM_DEFAULTS, type ProjectFormValues } from "../schemas/project.schema";

const PROJECT_THEMES = [
  "MebiChain Supply Hub",
  "Hospitality AI Concierge",
  "Smart Clinic HIS Cloud",
  "Retail Loyalty CDP",
  "Enterprise Contract Vault",
  "Green Energy Telemetry",
] as const;

export const buildProjectAutofillValues = (): ProjectFormValues => {
  const suffix = uniqueSuffix();
  const theme = getRandomItem(PROJECT_THEMES);
  const headcount = randomInt(3, 8);
  const durationMonths = randomInt(5, 9);
  const start = dayjs().startOf("month");

  return {
    code: `PRJ-${suffix}`,
    name: `${theme} ${suffix.slice(0, 2)}`,
    description: "Bản ghi mẫu để kiểm tra biểu mẫu trên máy local.",
    customerPartnerId: "none",
    managerUserId: "none",
    industryId: "none",
    customerRepresentativeName: "Nguyễn Văn An",
    salesUserIds: [],
    // Vai trò nhân sự là danh mục động (lookups) — để trống, người dùng nhập ở khối Cơ cấu nhân sự.
    resources: {},
    architectureType: PROJECT_FORM_DEFAULTS.architectureType,
    technologyStack: PROJECT_FORM_DEFAULTS.technologyStack,
    objective: PROJECT_FORM_DEFAULTS.objective,
    businessValue: PROJECT_FORM_DEFAULTS.businessValue,
    headcount,
    estimatedManMonths: headcount * durationMonths,
    startDate: start.format(URL_DATE_FORMAT),
    plannedEndDate: start.add(durationMonths, "month").format(URL_DATE_FORMAT),
    plannedAcceptanceDate: start.add(durationMonths, "month").format(URL_DATE_FORMAT),
    actualEndDate: "",
    progressMethod: "MANUAL",
    delayWarningDays: 7,
    notificationEnabled: true,
    status: "PLANNED",
    statusChangeReason: "",
  };
};
