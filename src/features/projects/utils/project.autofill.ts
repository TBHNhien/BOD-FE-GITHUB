import dayjs from "dayjs";
import { URL_DATE_FORMAT } from "@/shared/utils/date.utils";
import {
  getRandomItem,
  randomInt,
  randomPersonName,
  uniqueSuffix,
} from "@/shared/utils/autofill.utils";
import {
  DOMAIN_OPTIONS,
  PROJECT_ARCHITECTURE_LIST,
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
  const headcount = randomInt(3, 8);
  const durationMonths = randomInt(5, 9);
  const start = dayjs().startOf("month");

  return {
    code: `MEBI-${suffix}`,
    name: `${theme} ${suffix.slice(0, 2)}`,
    domain: getRandomItem(DOMAIN_OPTIONS).value,
    pmName: fullName,
    architecture: getRandomItem(PROJECT_ARCHITECTURE_LIST),
    techStack: getRandomItem(TECH_STACK_PRESETS),
    objective:
      "Chuẩn hoá quy trình nghiệp vụ cốt lõi của khách hàng và rút ngắn thời gian vận hành hằng ngày.",
    usage:
      "Ban điều hành theo dõi số liệu theo thời gian thực; nhân viên thao tác trên một nền tảng thống nhất.",
    headcount,
    manMonths: headcount * durationMonths,
    contractValue,
    costBudget,
    actualCost: 0,
    progress: 0,
    status: PROJECT_STATUS.ON_TRACK,
    startDate: start.format(URL_DATE_FORMAT),
    endDate: start.add(durationMonths, "month").format(URL_DATE_FORMAT),
  };
};
