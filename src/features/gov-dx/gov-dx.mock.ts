/** Số mẫu để BOD xem. Gắn `data-mock` trên UI. Đơn vị trong mảng tháng là đồng. */

export interface GovDxMonthRecord {
  periodStart: string;
  revenue: number;
  notes: string | null;
}

export interface GovDxProvinceSeed {
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  shortName: string;
  months: readonly GovDxMonthRecord[];
}

/** 12 số triệu đồng, tháng 1 → tháng 12 năm 2026. */
const yearOf = (million: readonly number[]): GovDxMonthRecord[] =>
  million.map((amount, index) => ({
    periodStart: `2026-${String(index + 1).padStart(2, "0")}-01`,
    revenue: amount * 1_000_000,
    notes: null,
  }));

export const GOV_DX_PROVINCES: readonly GovDxProvinceSeed[] = [
  {
    provinceId: 1,
    provinceCode: "79",
    provinceName: "Hồ Chí Minh",
    shortName: "TP.HCM",
    months: yearOf([280, 300, 320, 340, 360, 380, 400, 410, 430, 450, 550, 480]),
  },
  {
    provinceId: 2,
    provinceCode: "01",
    provinceName: "Hà Nội",
    shortName: "Hà Nội",
    months: yearOf([180, 190, 210, 220, 240, 250, 270, 280, 300, 380, 420, 360]),
  },
  {
    provinceId: 3,
    provinceCode: "48",
    provinceName: "Đà Nẵng",
    shortName: "Đà Nẵng",
    months: yearOf([90, 95, 100, 110, 120, 130, 140, 150, 160, 180, 210, 190]),
  },
  {
    provinceId: 4,
    provinceCode: "75",
    provinceName: "Đồng Nai",
    shortName: "Đồng Nai",
    months: yearOf([70, 75, 80, 85, 90, 95, 100, 110, 120, 160, 150, 170]),
  },
  {
    provinceId: 5,
    provinceCode: "92",
    provinceName: "Cần Thơ",
    shortName: "Cần Thơ",
    months: yearOf([40, 45, 50, 55, 60, 65, 70, 75, 80, 90, 110, 100]),
  },
  {
    provinceId: 6,
    provinceCode: "31",
    provinceName: "Hải Phòng",
    shortName: "Hải Phòng",
    months: yearOf([30, 32, 35, 40, 42, 45, 48, 50, 55, 70, 80, 75]),
  },
  {
    provinceId: 7,
    provinceCode: "56",
    provinceName: "Khánh Hòa",
    shortName: "Khánh Hòa",
    months: yearOf([20, 22, 25, 28, 30, 32, 35, 38, 40, 60, 55, 70]),
  },
  {
    provinceId: 8,
    provinceCode: "80",
    provinceName: "Tây Ninh",
    shortName: "Tây Ninh",
    months: yearOf([12, 14, 15, 16, 18, 20, 22, 24, 26, 40, 50, 45]),
  },
];

export const GOV_DX_DEFAULT_PROVINCE_ID = GOV_DX_PROVINCES[0]?.provinceId ?? 1;
