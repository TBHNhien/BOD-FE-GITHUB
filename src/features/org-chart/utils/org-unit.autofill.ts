import { getRandomItem, randomInt } from "@/shared/utils/autofill.utils";
import type { OrgUnitFormValues } from "../schemas/org-unit.schema";
import { ORG_UNIT_PARENT_ROOT } from "../schemas/org-unit.schema";

const SAMPLE_NAMES = [
  "Phòng Marketing",
  "Team Backend",
  "Team Frontend",
  "Phòng Kinh doanh",
  "Phòng Vận hành",
] as const;

const SAMPLE_NAMES_EN = [
  "Marketing Department",
  "Backend Team",
  "Frontend Team",
  "Sales Department",
  "Operations Department",
] as const;

export const buildOrgUnitAutofillValues = (options?: { parentId?: string }): OrgUnitFormValues => {
  const index = randomInt(0, SAMPLE_NAMES.length - 1);
  return {
    code: "",
    name: SAMPLE_NAMES[index] ?? getRandomItem(SAMPLE_NAMES),
    nameEn: SAMPLE_NAMES_EN[index] ?? getRandomItem(SAMPLE_NAMES_EN),
    parentId: options?.parentId ?? ORG_UNIT_PARENT_ROOT,
    headcount: String(randomInt(0, 40)),
    displayOrder: String(randomInt(1, 20)),
    isActive: getRandomItem([true, true, false] as const),
  };
};
