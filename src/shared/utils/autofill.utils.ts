const FAMILY_NAMES = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Võ", "Đặng", "Bùi"];
const MIDDLE_NAMES = ["Minh", "Ngọc", "Hoàng", "Thanh", "Quốc", " Gia", "Bảo", "Đức"];
const GIVEN_NAMES = [
  "Thịnh",
  "Hùng",
  "Lan",
  "Hương",
  "Tuấn",
  "Linh",
  "Khoa",
  "Châu",
  "Nam",
  "Trang",
];
const STREETS = ["Nguyễn Huệ", "Lê Lợi", "Điện Biên Phủ", "Võ Văn Tần", "Hai Bà Trưng", "Pasteur"];

export const getRandomItem = <T>(items: readonly T[]): T => {
  const index = Math.floor(Math.random() * items.length);
  return items[index] as T;
};

/** Lấy ngẫu nhiên tối đa `max` phần tử khác nhau (không làm thay đổi mảng gốc). */
export const getRandomSubset = <T>(items: readonly T[], max: number): T[] =>
  [...items].sort(() => Math.random() - 0.5).slice(0, Math.min(max, items.length));

export const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const randomDigits = (length: number): string =>
  Array.from({ length }, () => randomInt(0, 9)).join("");

export const uniqueSuffix = (): string =>
  `${Date.now().toString(36).slice(-4).toUpperCase()}${randomDigits(2)}`;

export const randomPersonName = (): {
  firstName: string;
  lastName: string;
  fullName: string;
} => {
  const lastName = getRandomItem(FAMILY_NAMES);
  const middle = getRandomItem(MIDDLE_NAMES).trim();
  const firstName = getRandomItem(GIVEN_NAMES);
  return {
    firstName,
    lastName,
    fullName: `${lastName} ${middle} ${firstName}`,
  };
};

export const randomPhoneNumber = (): string => {
  const prefixes = ["090", "091", "093", "097", "098", "038", "079"] as const;
  return `${getRandomItem(prefixes)}${randomDigits(7)}`;
};

export const randomEmail = (domain = "mebisoft.vn"): string =>
  `user.${uniqueSuffix().toLowerCase()}@${domain}`;

export const randomStreetAddress = (): string =>
  `${randomInt(10, 399)} ${getRandomItem(STREETS)}, Quận 1, TP. Hồ Chí Minh`;
