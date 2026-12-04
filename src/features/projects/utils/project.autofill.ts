import dayjs from "dayjs";
import { URL_DATE_FORMAT } from "@/shared/utils/date.utils";
import { getRandomItem, randomInt, uniqueSuffix } from "@/shared/utils/autofill.utils";
import {
  PROJECT_ARCHITECTURE_LIST,
  PROJECT_PHASE_STATUS,
  TECH_STACK_PRESETS,
} from "../constants/project.constants";
import type { PhaseFormValues, ProjectFormValues } from "../schemas/project.schema";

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
    code: "",
    name: `${theme} ${suffix.slice(0, 2)}`,
    description: "Bản ghi mẫu để kiểm tra biểu mẫu trên máy local.",
    customerPartnerId: "none",
    managerUserId: "none",
    industryIds: [],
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
  };
};

const PHASE_NAMES = [
  "Khảo sát nghiệp vụ",
  "Thiết kế giải pháp",
  "Phát triển phân hệ",
  "Kiểm thử nghiệm thu",
  "Đào tạo bàn giao",
] as const;

export const buildPhaseAutofillValues = (sequence: number): PhaseFormValues => {
  const suffix = uniqueSuffix();
  const start = dayjs();
  return {
    code: `GD-${suffix}`,
    name: `${getRandomItem(PHASE_NAMES)} ${suffix.slice(0, 2)}`,
    sequence,
    status: PROJECT_PHASE_STATUS.PLANNED,
    progressPercent: 0,
    description: "Bản ghi mẫu để kiểm tra giai đoạn trên máy local.",
    notes: "",
    plannedStartDate: start.format(URL_DATE_FORMAT),
    plannedEndDate: start.add(randomInt(1, 3), "month").format(URL_DATE_FORMAT),
    actualStartDate: "",
    actualEndDate: "",
    acceptedDate: "",
  };
};
