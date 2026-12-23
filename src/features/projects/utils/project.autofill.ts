import dayjs from "dayjs";
import { URL_DATE_FORMAT } from "@/shared/utils/date.utils";
import { getRandomItem, randomInt, uniqueSuffix } from "@/shared/utils/autofill.utils";
import {
  PROJECT_FORM_DEFAULTS,
  resourceFormKey,
  type ProjectFormValues,
} from "../schemas/project.schema";
import type { ProjectResourceRoleOption } from "../types/project.type";

const PROJECT_THEMES = [
  "MebiChain Supply Hub",
  "Hospitality AI Concierge",
  "Smart Clinic HIS Cloud",
  "Retail Loyalty CDP",
  "Enterprise Contract Vault",
  "Green Energy Telemetry",
] as const;

/** Mỗi vai trò đang dùng nhận 0–3 người; đảm bảo ít nhất một vai trò có người để thấy chi phí tạm tính. */
const buildResourcesAutofill = (
  roles: readonly ProjectResourceRoleOption[],
): ProjectFormValues["resources"] => {
  const quantities: number[] = roles.map(() => randomInt(0, 3));
  if (roles.length > 0 && !quantities.some((quantity) => quantity > 0)) quantities[0] = 2;
  return Object.fromEntries(
    roles.map((role, index) => [
      resourceFormKey(role.id),
      { quantity: quantities[index], unitCostOverride: null, notes: null },
    ]),
  );
};

export const buildProjectAutofillValues = (
  roles: readonly ProjectResourceRoleOption[] = [],
): ProjectFormValues => {
  const suffix = uniqueSuffix();
  const theme = getRandomItem(PROJECT_THEMES);
  const headcount = randomInt(3, 8);
  const durationMonths = randomInt(5, 9);
  const start = dayjs().startOf("month");

  return {
    name: `${theme} ${suffix.slice(0, 2)}`,
    description: "Bản ghi mẫu để kiểm tra biểu mẫu trên máy local.",
    customerPartnerId: "none",
    managerUserId: "none",
    industryId: "none",
    customerRepresentativeName: "Nguyễn Văn An",
    salesUserIds: [],
    resources: buildResourcesAutofill(roles),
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
    commissionAmount: String(randomInt(5, 50) * 1_000_000),
    commissionPercent: "",
    progressMethod: "MANUAL",
    delayWarningDays: 7,
    notificationEnabled: true,
    status: "PLANNED",
    statusChangeReason: "",
  };
};
