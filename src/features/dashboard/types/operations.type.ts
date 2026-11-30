import type { AlertItem, RevenueStructureItem } from "./executive.type";

/** Dữ liệu BỔ SUNG cho màn 1.3 mà BE chưa trả — hiện lấy từ BFF mock `/api/mock/overview/operations`. */
export interface BudgetKpi {
  budgetBillion: number;
  actualBillion: number;
  usedPercent: number;
}

/** Khoá nối dòng P&L với số liệu THẬT từ `/dashboard/executive/overview`. */
export type PnlRealKey = "revenue" | "grossProfit" | "operatingCost" | "netProfit";

export interface PnlRow {
  key: string;
  label: string;
  level: 0 | 1;
  /** Số mẫu (tỷ). Nếu có `realKey`, cột Thực tế được thay bằng số thật từ BE. */
  actualBillion: number;
  planBillion: number;
  /** Dòng chi phí: vượt kế hoạch là xấu. */
  isCost: boolean;
  realKey?: PnlRealKey;
  /** Dòng biên lợi nhuận: `actualBillion`/`planBillion` là số % (không phải tỷ đồng). */
  isPercent?: boolean;
}

export interface ReceivableBucket {
  label: string;
  valueBillion: number;
  percent: number;
  tone: "success" | "warning" | "brand" | "danger";
}

export interface OperationsExtraData {
  receivable: {
    totalBillion: number;
    deltaPercent: number;
    inTermBillion: number;
    inTermPercent: number;
  };
  netCashflow: {
    valueBillion: number;
    deltaPercent: number;
    inBillion: number;
    outBillion: number;
  };
  opexBudget: BudgetKpi;
  revenueBudget: BudgetKpi;
  revenueStructure: RevenueStructureItem[];
  pnl: PnlRow[];
  planVsActual: {
    key: string;
    label: string;
    actualBillion: number;
    planBillion: number;
    isCost: boolean;
  }[];
  receivableAging: ReceivableBucket[];
  cashflow: {
    labels: string[];
    inflowBillion: number[];
    outflowBillion: number[];
    cumulativeNetBillion: number[];
  };
  efficiency: {
    key: "resourceUtilization" | "projectCompletion" | "costToRevenue" | "productivity";
    value: number;
    unit: "percent" | "millionPerHead";
    deltaPercent: number;
  }[];
  opexStructure: {
    totalBillion: number;
    items: { label: string; valueBillion: number; percent: number }[];
  };
  alerts: AlertItem[];
}
