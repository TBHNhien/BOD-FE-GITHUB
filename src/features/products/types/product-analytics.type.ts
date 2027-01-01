import type { UserSalutation } from "@/shared/types/user-salutation";
import type { PartnerLink } from "@/features/partners";
import type { ProductIndustry } from "./product.type";

export interface ProductLookupOwner {
  id: number;
  fullName: string;
  salutation?: UserSalutation | null;
}

export interface ProductLookupIndustry {
  id: number;
  code: string;
  name: string;
  isActive: boolean;
}

export interface ProductLookupPartner {
  id: number;
  code: string;
  name: string;
  partnerType: string | null;
  status: string;
}

export interface ProductLookupsResponse {
  owners: ProductLookupOwner[];
  industries: ProductLookupIndustry[];
  partners: ProductLookupPartner[];
}

export type ProductAnalyticsPeriodType = "Day" | "Month" | "Quarter" | "Year" | "Custom";

export interface ProductAnalyticsFilterParams {
  periodType?: ProductAnalyticsPeriodType;
  year?: number;
  quarter?: number;
  month?: number;
  specificDay?: string;
  fromDate?: string;
  toDate?: string;
  search?: string;
  status?: string;
  pricingModel?: string;
  industryId?: number;
  ownerUserId?: number;
}

export interface ProductAnalyticsPeriodInfo {
  periodType: string;
  fromDate: string;
  toDate: string;
  compareFromDate: string;
  compareToDate: string;
  displayText: string;
}

export interface ProductAnalyticsSummary {
  totalProducts: number;
  activeProducts: number;
  productsWithProjects: number;
  totalLinkedProjects: number;
  totalContractRevenue: number;
  revenueGrowthPercent: number | null;
}

export interface ProductAnalyticsItem {
  id: number;
  code: string;
  name: string;
  description: string | null;
  status: string;
  pricingModel: string | null;
  demoUrl: string | null;
  ownerUserId: number | null;
  ownerName: string | null;
  ownerSalutation?: UserSalutation | null;
  createdAt: string | null;
  lastModifiedAt: string | null;
  industries: ProductIndustry[];
  partnerCount: number;
  partners: PartnerLink[];
  /** Tiền tệ HĐ liên kết; `MULTI` khi nhiều loại tiền. */
  contractCurrency: string | null;
  totalLinkedProjects: number;
  periodLinkedProjects: number;
  /** Có thể `null` khi BE không có số liệu kỳ. */
  contractRevenue: number | null;
  totalContractRevenueAllTime: number | null;
  revenueGrowthPercent: number | null;
}

export interface ProductStatusBreakdownItem {
  status: string;
  productCount: number;
}

export interface ProductIndustryBreakdownItem {
  industryId: number;
  industryCode: string;
  industryName: string;
  productCount: number;
  contractRevenue: number;
}

export interface ProductAnalyticsResponse {
  periodInfo: ProductAnalyticsPeriodInfo;
  summary: ProductAnalyticsSummary;
  products: ProductAnalyticsItem[];
  statusBreakdown: ProductStatusBreakdownItem[];
  industryBreakdown: ProductIndustryBreakdownItem[];
}
