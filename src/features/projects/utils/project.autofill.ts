import dayjs from "dayjs";
import { URL_DATE_FORMAT } from "@/shared/utils/date.utils";
import { getRandomItem, randomInt, uniqueSuffix } from "@/shared/utils/autofill.utils";
import {
  PROJECT_ARCHITECTURE_LIST,
  PROJECT_RESOURCE_ROLES,
  TECH_STACK_PRESETS,
} from "../constants/project.constants";
import { EMPTY_PROJECT_RESOURCES } from "../types/project.type";
import type { ProjectFormValues } from "../schemas/project.schema";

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
    salesUserIds: [],
    resources: PROJECT_RESOURCE_ROLES.reduce(
      (resources, role) => ({ ...resources, [role]: randomInt(0, 4) }),
      { ...EMPTY_PROJECT_RESOURCES },
    ),
    architectureType: getRandomItem(PROJECT_ARCHITECTURE_LIST),
    technologyStack: getRandomItem(TECH_STACK_PRESETS),
    objective:
      "Chuẩn hoá quy trình nghiệp vụ cốt lõi của khách hàng và rút ngắn thời gian vận hành hằng ngày.",
    businessValue:
      "Ban điều hành theo dõi số liệu theo thời gian thực; nhân viên thao tác trên một nền tảng thống nhất.",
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
