import {
  getRandomItem,
  randomInt,
  randomPersonName,
  uniqueSuffix,
} from "@/shared/utils/autofill.utils";
import {
  BUSINESS_UNIT_OPTIONS,
  DOMAIN_OPTIONS,
  PROJECT_STATUS,
  TECH_STACK_PRESETS,
} from "../constants/project.constants";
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
  const { fullName } = randomPersonName();
  const contractValue = Number((randomInt(25, 95) / 10).toFixed(1));
  const costBudget = Number((contractValue * 0.62).toFixed(1));

  return {
    code: `MEBI-${suffix}`,
    name: `${theme} ${suffix.slice(0, 2)}`,
    businessUnit: getRandomItem(BUSINESS_UNIT_OPTIONS).value,
    domain: getRandomItem(DOMAIN_OPTIONS).value,
    pmName: fullName,
    contractValue,
    costBudget,
    manMonths: randomInt(16, 48),
    progress: randomInt(15, 75),
    status: PROJECT_STATUS.ON_TRACK,
    startDate: "2026-07-01",
    endDate: "2026-12-20",
    techStack: getRandomItem(TECH_STACK_PRESETS),
    description:
      "Chuẩn hoá module nghiệp vụ cốt lõi từ dự án thực chiến để đóng gói thành sản phẩm SaaS đa tenant trên nền tảng MebiOS.",
  };
};
