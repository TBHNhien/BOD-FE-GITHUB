import { getRandomItem } from "@/shared/utils/autofill.utils";
import type { BodFormValues } from "../schemas/bod.schema";

const NAMES = [
  "Nguyễn Hoàng Long",
  "Trần Mai Anh",
  "Lê Thanh Tùng",
  "Phạm Ngọc Diệp",
  "Võ Gia Bảo",
];
const POSITIONS = ["Thành viên HĐQT", "Thành viên độc lập", "Phó Chủ tịch HĐQT"];

export const buildBodAutofillValues = (): BodFormValues => ({
  fullName: getRandomItem(NAMES),
  position: getRandomItem(POSITIONS),
  notes: "Dữ liệu mẫu autofill (local)",
});
