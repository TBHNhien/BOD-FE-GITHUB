export type SaasProductStatus = "active" | "deploying" | "developing";
export type SaasCustomerGroup = "active" | "new" | "renewal" | "churned";

export interface SaasShareItem {
  label: string;
  value: number;
}

export interface SaasCustomer360Item {
  id: string;
  company: string;
  segment: string;
  groupStatus: SaasCustomerGroup;
  planName: string;
  mrrMillion: number;
  revenueBillion: number;
  projects: number;
  products: string;
  since: string;
  expiryDate: string;
  contactName: string;
}

export interface SaasProductItem {
  id: string;
  code: string;
  name: string;
  description: string;
  group: string;
  status: SaasProductStatus;
  pricingModel: string;
  version: string;
  versionDate: string;
  roadmap: string;
  customers: number;
  customerGrowthPercent: number;
  newCustomersYtd: number;
  newCustomersGrowthPercent: number;
  renewalDue: number;
  churned: number;
  churnedDeltaPercent: number;
  revenueBillion: number;
  revenueGrowthPercent: number;
  mrrMillion: number;
  mrrGrowthPercent: number;
  arrBillion: number;
  arrGrowthPercent: number;
  marginPercent: number;
  marginDeltaPoints: number;
  revenueSharePercent: number;
  customerSharePercent: number;
  monthlyRevenueBillion: readonly number[];
  monthlyMarginPercent: readonly number[];
  packageMix: readonly SaasShareItem[];
  industryMix: readonly SaasShareItem[];
  pnl: {
    revenueBillion: number;
    directCostBillion: number;
    opexBillion: number;
    profitBillion: number;
    marginPercent: number;
    directCostPercent: number;
    opexPercent: number;
  };
  customer360: {
    company: string;
    group: string;
    revenueBillion: number;
    projects: number;
    products: string;
    since: string;
  };
  customerDirectory: readonly SaasCustomer360Item[];
  contracts: {
    total: number;
    active: number;
    activeValueBillion: number;
    revenueYtdBillion: number;
  };
  usage: {
    activeUsers: number;
    uptimePercent: number;
    avgLatencyMs: number;
    npsScore: number;
  };
  roadmapItems: readonly {
    version: string;
    targetDate: string;
    summary: string;
    status: "released" | "inProgress" | "planned";
  }[];
  documents: readonly { label: string; count: number }[];
  /** Đánh dấu sản phẩm lấy từ BE thật (`false`) hay mẫu (`true`). */
  isRealProduct?: boolean;
}

export interface SaasMockBundle {
  year: number;
  compareYear: number;
  summary: {
    totalProducts: number;
    totalCustomers: number;
    customerGrowthPercent: number;
    totalRevenueBillion: number;
    revenueGrowthPercent: number;
    mrrMillion: number;
    mrrGrowthPercent: number;
    arrBillion: number;
    arrGrowthPercent: number;
  };
  monthlyRevenueBillion: readonly number[];
  monthlyGrowthPercent: readonly number[];
  customerStatus: {
    active: number;
    newCustomers: number;
    renewalDue: number;
    churned: number;
  };
  products: readonly SaasProductItem[];
}

const buildCustomerDirectory = (
  productCode: string,
  productName: string,
  primaryCompany: string,
  primaryGroup: string,
  primaryRevBillion: number,
  mrrBase: number,
): readonly SaasCustomer360Item[] => [
  {
    id: `${productCode.toLowerCase()}-c1`,
    company: primaryCompany,
    segment: primaryGroup,
    groupStatus: "active",
    planName: "Enterprise",
    mrrMillion: Math.max(8, Math.round(mrrBase * 0.22 * 10) / 10),
    revenueBillion: primaryRevBillion,
    projects: 3,
    products: `${productName}, MebiOS`,
    since: "03/2024",
    expiryDate: "31/12/2026",
    contactName: "Lê Quốc Anh – Phó TGĐ",
  },
  {
    id: `${productCode.toLowerCase()}-c2`,
    company: "Công ty CP Nông nghiệp Xanh Mekong",
    segment: "Nông nghiệp & Thủy sản",
    groupStatus: "new",
    planName: "Professional",
    mrrMillion: Math.max(5, Math.round(mrrBase * 0.14 * 10) / 10),
    revenueBillion: Math.round(primaryRevBillion * 0.55 * 100) / 100,
    projects: 1,
    products: productName,
    since: "09/2026",
    expiryDate: "30/09/2027",
    contactName: "Trần Thu Hà – Giám đốc Vận hành",
  },
  {
    id: `${productCode.toLowerCase()}-c3`,
    company: "Tập đoàn Logistics Cửu Long",
    segment: "Thương mại & Logistics",
    groupStatus: "renewal",
    planName: "Enterprise",
    mrrMillion: Math.max(6, Math.round(mrrBase * 0.18 * 10) / 10),
    revenueBillion: Math.round(primaryRevBillion * 0.72 * 100) / 100,
    projects: 2,
    products: `${productName}, Data Warehouse`,
    since: "01/2025",
    expiryDate: "15/12/2026",
    contactName: "Phạm Minh Tuấn – Giám đốc CNTT",
  },
  {
    id: `${productCode.toLowerCase()}-c4`,
    company: "Công ty TNHH Thương mại Nam Việt",
    segment: "Bán lẻ & Phân phối",
    groupStatus: "churned",
    planName: "Standard",
    mrrMillion: 0,
    revenueBillion: Math.round(primaryRevBillion * 0.25 * 100) / 100,
    projects: 1,
    products: productName,
    since: "05/2024",
    expiryDate: "31/08/2026",
    contactName: "Nguyễn Hoàng Nam – Trưởng phòng KD",
  },
];

// shortcut: Số liệu mẫu SaaS đồng bộ quy mô 13,6 tỷ/năm với màn 1.1 khi BE chưa có đủ dữ liệu thuê bao thực tế.
export const SAAS_MOCK: SaasMockBundle = {
  year: 2026,
  compareYear: 2025,
  summary: {
    totalProducts: 8,
    totalCustomers: 148,
    customerGrowthPercent: 18.4,
    totalRevenueBillion: 13.6,
    revenueGrowthPercent: 24.5,
    mrrMillion: 1135,
    mrrGrowthPercent: 26.2,
    arrBillion: 13.6,
    arrGrowthPercent: 24.5,
  },
  monthlyRevenueBillion: [0.72, 0.8, 0.88, 0.95, 1.04, 1.12, 1.18, 1.25, 1.32, 1.38, 1.44, 1.52],
  monthlyGrowthPercent: [14, 16, 17, 18, 20, 21, 22, 23, 24, 24.5, 25.2, 26.1],
  customerStatus: {
    active: 148,
    newCustomers: 26,
    renewalDue: 29,
    churned: 7,
  },
  products: [
    {
      id: "crm-callcenter",
      code: "CR",
      name: "CRM & CallCenter",
      description: "CRM, quản lý bán hàng/khách hàng, CallCenter đa kênh (voice, chat, social)",
      group: "Business Platform",
      status: "active",
      pricingModel: "Thuê bao (theo user/gói)",
      version: "v3.6",
      versionDate: "02/2026",
      roadmap: "v3.7 (03/2026)",
      customers: 38,
      customerGrowthPercent: 18.5,
      newCustomersYtd: 7,
      newCustomersGrowthPercent: 16.7,
      renewalDue: 6,
      churned: 2,
      churnedDeltaPercent: -25.0,
      revenueBillion: 3.8,
      revenueGrowthPercent: 28.9,
      mrrMillion: 317,
      mrrGrowthPercent: 26.8,
      arrBillion: 3.8,
      arrGrowthPercent: 24.5,
      marginPercent: 39.5,
      marginDeltaPoints: 6.8,
      revenueSharePercent: 28,
      customerSharePercent: 26,
      monthlyRevenueBillion: [0.2, 0.23, 0.25, 0.27, 0.29, 0.31, 0.33, 0.35, 0.37, 0.39, 0.4, 0.41],
      monthlyMarginPercent: [33, 34, 35, 36, 37, 37.5, 38, 38.5, 39, 39.2, 39.4, 39.5],
      packageMix: [
        { label: "Enterprise", value: 46 },
        { label: "Professional", value: 29 },
        { label: "Standard", value: 17 },
        { label: "Basic", value: 8 },
      ],
      industryMix: [
        { label: "Nông nghiệp & Thủy sản", value: 32 },
        { label: "Sản xuất", value: 20 },
        { label: "Thương mại & Dịch vụ", value: 18 },
        { label: "Nhà nước", value: 15 },
        { label: "Khác", value: 15 },
      ],
      pnl: {
        revenueBillion: 3.8,
        directCostBillion: 1.52,
        opexBillion: 0.78,
        profitBillion: 1.5,
        marginPercent: 39.5,
        directCostPercent: 40.0,
        opexPercent: 20.5,
      },
      customer360: {
        company: "Công ty CP Quốc Việt",
        group: "Nông nghiệp & Thủy sản · Khách hàng trọng điểm",
        revenueBillion: 0.68,
        projects: 3,
        products: "CRM, CDP",
        since: "Từ 2024",
      },
      customerDirectory: buildCustomerDirectory(
        "CR",
        "CRM & CallCenter",
        "Công ty CP Quốc Việt",
        "Nông nghiệp & Thủy sản",
        0.68,
        317,
      ),
      contracts: {
        total: 44,
        active: 38,
        activeValueBillion: 4.2,
        revenueYtdBillion: 3.8,
      },
      usage: {
        activeUsers: 4200,
        uptimePercent: 99.95,
        avgLatencyMs: 118,
        npsScore: 68,
      },
      roadmapItems: [
        {
          version: "v3.6",
          targetDate: "02/2026",
          summary: "Hợp nhất CallCenter đa kênh và ghi âm AI tự động tóm tắt cuộc gọi",
          status: "released",
        },
        {
          version: "v3.7",
          targetDate: "03/2026",
          summary: "Chấm điểm Lead tự động theo hành vi và đồng bộ Zalo OA hai chiều",
          status: "inProgress",
        },
        {
          version: "v3.8",
          targetDate: "06/2026",
          summary: "Dự báo doanh số theo quý và cảnh báo khách hàng có nguy cơ rời bỏ",
          status: "planned",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 12 },
        { label: "Phụ lục & Gói cước", count: 4 },
        { label: "Biên bản nghiệm thu", count: 8 },
        { label: "Hóa đơn chứng từ", count: 16 },
      ],
    },
    {
      id: "cdp",
      code: "CD",
      name: "CDP",
      description: "Customer Data Platform – quản lý, hợp nhất và khai thác dữ liệu khách hàng",
      group: "Data & AI",
      status: "active",
      pricingModel: "Thuê bao (theo dung lượng hồ sơ)",
      version: "v2.8",
      versionDate: "01/2026",
      roadmap: "v2.9 (04/2026)",
      customers: 25,
      customerGrowthPercent: 15.2,
      newCustomersYtd: 5,
      newCustomersGrowthPercent: 14.0,
      renewalDue: 5,
      churned: 1,
      churnedDeltaPercent: -15.0,
      revenueBillion: 2.45,
      revenueGrowthPercent: 24.1,
      mrrMillion: 204,
      mrrGrowthPercent: 22.4,
      arrBillion: 2.45,
      arrGrowthPercent: 24.1,
      marginPercent: 41.2,
      marginDeltaPoints: 4.5,
      revenueSharePercent: 18,
      customerSharePercent: 17,
      monthlyRevenueBillion: [
        0.14, 0.15, 0.17, 0.18, 0.19, 0.2, 0.21, 0.22, 0.23, 0.24, 0.25, 0.27,
      ],
      monthlyMarginPercent: [36, 37, 37.5, 38, 38.6, 39, 39.5, 40, 40.3, 40.7, 41, 41.2],
      packageMix: [
        { label: "Enterprise", value: 52 },
        { label: "Professional", value: 30 },
        { label: "Standard", value: 12 },
        { label: "Basic", value: 6 },
      ],
      industryMix: [
        { label: "Thương mại & Dịch vụ", value: 34 },
        { label: "Nông nghiệp & Thủy sản", value: 24 },
        { label: "Sản xuất", value: 18 },
        { label: "Tài chính", value: 14 },
        { label: "Khác", value: 10 },
      ],
      pnl: {
        revenueBillion: 2.45,
        directCostBillion: 0.93,
        opexBillion: 0.51,
        profitBillion: 1.01,
        marginPercent: 41.2,
        directCostPercent: 38.0,
        opexPercent: 20.8,
      },
      customer360: {
        company: "Bán lẻ Mekong Group",
        group: "Thương mại & Dịch vụ · Khách hàng trọng điểm",
        revenueBillion: 0.52,
        projects: 2,
        products: "CDP, POS",
        since: "Từ 2024",
      },
      customerDirectory: buildCustomerDirectory(
        "CD",
        "CDP",
        "Bán lẻ Mekong Group",
        "Thương mại & Dịch vụ",
        0.52,
        204,
      ),
      contracts: {
        total: 29,
        active: 25,
        activeValueBillion: 2.8,
        revenueYtdBillion: 2.45,
      },
      usage: {
        activeUsers: 2850,
        uptimePercent: 99.96,
        avgLatencyMs: 95,
        npsScore: 71,
      },
      roadmapItems: [
        {
          version: "v2.8",
          targetDate: "01/2026",
          summary: "Hợp nhất danh tính khách hàng đa nguồn thời gian thực",
          status: "released",
        },
        {
          version: "v2.9",
          targetDate: "04/2026",
          summary: "Phân khúc khách hàng tự động bằng AI và đồng bộ chiến dịch quảng cáo",
          status: "inProgress",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 9 },
        { label: "Phụ lục & Gói cước", count: 3 },
        { label: "Biên bản nghiệm thu", count: 7 },
        { label: "Hóa đơn chứng từ", count: 12 },
      ],
    },
    {
      id: "kpi-hrm",
      code: "KH",
      name: "KPI & HRM",
      description: "Quản trị mục tiêu (KPI) và quản trị nhân sự toàn diện (HRM)",
      group: "Business Platform",
      status: "active",
      pricingModel: "Thuê bao (theo nhân sự)",
      version: "v4.1",
      versionDate: "02/2026",
      roadmap: "v4.2 (05/2026)",
      customers: 22,
      customerGrowthPercent: 14.3,
      newCustomersYtd: 4,
      newCustomersGrowthPercent: 12.5,
      renewalDue: 5,
      churned: 1,
      churnedDeltaPercent: -10.0,
      revenueBillion: 1.9,
      revenueGrowthPercent: 20.6,
      mrrMillion: 158,
      mrrGrowthPercent: 19.5,
      arrBillion: 1.9,
      arrGrowthPercent: 20.6,
      marginPercent: 37.8,
      marginDeltaPoints: 3.9,
      revenueSharePercent: 14,
      customerSharePercent: 15,
      monthlyRevenueBillion: [
        0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.16, 0.17, 0.18, 0.19, 0.19, 0.2,
      ],
      monthlyMarginPercent: [33, 33.8, 34.4, 35, 35.5, 36, 36.4, 36.8, 37.1, 37.4, 37.6, 37.8],
      packageMix: [
        { label: "Enterprise", value: 40 },
        { label: "Professional", value: 34 },
        { label: "Standard", value: 18 },
        { label: "Basic", value: 8 },
      ],
      industryMix: [
        { label: "Sản xuất", value: 35 },
        { label: "Nông nghiệp & Thủy sản", value: 22 },
        { label: "Thương mại & Dịch vụ", value: 20 },
        { label: "Nhà nước", value: 13 },
        { label: "Khác", value: 10 },
      ],
      pnl: {
        revenueBillion: 1.9,
        directCostBillion: 0.78,
        opexBillion: 0.4,
        profitBillion: 0.72,
        marginPercent: 37.8,
        directCostPercent: 41.1,
        opexPercent: 21.1,
      },
      customer360: {
        company: "Thép Minh Long",
        group: "Sản xuất · Khách hàng trọng điểm",
        revenueBillion: 0.41,
        projects: 2,
        products: "KPI & HRM",
        since: "Từ 2023",
      },
      customerDirectory: buildCustomerDirectory(
        "KH",
        "KPI & HRM",
        "Thép Minh Long",
        "Sản xuất công nghiệp",
        0.41,
        158,
      ),
      contracts: {
        total: 26,
        active: 22,
        activeValueBillion: 2.1,
        revenueYtdBillion: 1.9,
      },
      usage: {
        activeUsers: 6400,
        uptimePercent: 99.92,
        avgLatencyMs: 130,
        npsScore: 65,
      },
      roadmapItems: [
        {
          version: "v4.1",
          targetDate: "02/2026",
          summary: "Đánh giá OKR/KPI theo chu kỳ quý và chấm công khuôn mặt",
          status: "released",
        },
        {
          version: "v4.2",
          targetDate: "05/2026",
          summary: "Tính lương tự động đa chi nhánh và phân tích biến động nhân sự",
          status: "inProgress",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 8 },
        { label: "Phụ lục & Gói cước", count: 3 },
        { label: "Biên bản nghiệm thu", count: 6 },
        { label: "Hóa đơn chứng từ", count: 10 },
      ],
    },
    {
      id: "data-warehouse",
      code: "DW",
      name: "Data Warehouse",
      description: "Kho dữ liệu doanh nghiệp, tích hợp, phân tích và báo cáo thông minh",
      group: "Data & AI",
      status: "deploying",
      pricingModel: "Enterprise License + Cloud",
      version: "v2.3",
      versionDate: "01/2026",
      roadmap: "v2.4 (04/2026)",
      customers: 17,
      customerGrowthPercent: 21.0,
      newCustomersYtd: 3,
      newCustomersGrowthPercent: 22.0,
      renewalDue: 4,
      churned: 1,
      churnedDeltaPercent: -20.0,
      revenueBillion: 1.65,
      revenueGrowthPercent: 27.8,
      mrrMillion: 138,
      mrrGrowthPercent: 25.6,
      arrBillion: 1.65,
      arrGrowthPercent: 27.8,
      marginPercent: 36.4,
      marginDeltaPoints: 5.1,
      revenueSharePercent: 12,
      customerSharePercent: 12,
      monthlyRevenueBillion: [
        0.09, 0.1, 0.11, 0.12, 0.13, 0.14, 0.14, 0.15, 0.16, 0.16, 0.17, 0.18,
      ],
      monthlyMarginPercent: [31, 31.8, 32.4, 33, 33.6, 34.1, 34.6, 35, 35.4, 35.8, 36.1, 36.4],
      packageMix: [
        { label: "Enterprise", value: 60 },
        { label: "Professional", value: 26 },
        { label: "Standard", value: 10 },
        { label: "Basic", value: 4 },
      ],
      industryMix: [
        { label: "Tài chính & Ngân hàng", value: 30 },
        { label: "Sản xuất", value: 26 },
        { label: "Logistics", value: 20 },
        { label: "Nhà nước", value: 14 },
        { label: "Khác", value: 10 },
      ],
      pnl: {
        revenueBillion: 1.65,
        directCostBillion: 0.69,
        opexBillion: 0.36,
        profitBillion: 0.6,
        marginPercent: 36.4,
        directCostPercent: 41.8,
        opexPercent: 21.8,
      },
      customer360: {
        company: "DAT Group",
        group: "Đa ngành · Khách hàng chiến lược",
        revenueBillion: 0.48,
        projects: 3,
        products: "Data Warehouse, Context Hub",
        since: "Từ 2024",
      },
      customerDirectory: buildCustomerDirectory(
        "DW",
        "Data Warehouse",
        "DAT Group",
        "Đa ngành · Hạ tầng số",
        0.48,
        138,
      ),
      contracts: {
        total: 20,
        active: 17,
        activeValueBillion: 1.95,
        revenueYtdBillion: 1.65,
      },
      usage: {
        activeUsers: 1850,
        uptimePercent: 99.98,
        avgLatencyMs: 88,
        npsScore: 73,
      },
      roadmapItems: [
        {
          version: "v2.3",
          targetDate: "01/2026",
          summary: "Bộ kết nối ERP/SAP sẵn có và cảnh báo chất lượng dữ liệu",
          status: "released",
        },
        {
          version: "v2.4",
          targetDate: "04/2026",
          summary: "Truy vấn báo cáo bằng ngôn ngữ tự nhiên cho Ban Điều Hành",
          status: "inProgress",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 7 },
        { label: "Phụ lục & Gói cước", count: 2 },
        { label: "Biên bản nghiệm thu", count: 6 },
        { label: "Hóa đơn chứng từ", count: 9 },
      ],
    },
    {
      id: "ecommerce-pos",
      code: "EC",
      name: "E-commerce & POS",
      description: "Nền tảng bán hàng đa kênh và quản lý điểm bán (POS)",
      group: "Commerce",
      status: "active",
      pricingModel: "Thuê bao (theo điểm bán)",
      version: "v3.2",
      versionDate: "02/2026",
      roadmap: "v3.3 (05/2026)",
      customers: 16,
      customerGrowthPercent: 16.0,
      newCustomersYtd: 3,
      newCustomersGrowthPercent: 15.0,
      renewalDue: 3,
      churned: 1,
      churnedDeltaPercent: -12.0,
      revenueBillion: 1.35,
      revenueGrowthPercent: 22.4,
      mrrMillion: 113,
      mrrGrowthPercent: 21.0,
      arrBillion: 1.35,
      arrGrowthPercent: 22.4,
      marginPercent: 35.1,
      marginDeltaPoints: 3.2,
      revenueSharePercent: 10,
      customerSharePercent: 11,
      monthlyRevenueBillion: [
        0.07, 0.08, 0.09, 0.1, 0.11, 0.11, 0.12, 0.12, 0.13, 0.13, 0.14, 0.15,
      ],
      monthlyMarginPercent: [31.5, 32, 32.3, 32.8, 33.1, 33.5, 33.8, 34.1, 34.4, 34.7, 34.9, 35.1],
      packageMix: [
        { label: "Enterprise", value: 34 },
        { label: "Professional", value: 36 },
        { label: "Standard", value: 22 },
        { label: "Basic", value: 8 },
      ],
      industryMix: [
        { label: "Thương mại & Dịch vụ", value: 48 },
        { label: "Thực phẩm & Đồ uống", value: 25 },
        { label: "Nông nghiệp & Thủy sản", value: 15 },
        { label: "Khác", value: 12 },
      ],
      pnl: {
        revenueBillion: 1.35,
        directCostBillion: 0.57,
        opexBillion: 0.3,
        profitBillion: 0.48,
        marginPercent: 35.1,
        directCostPercent: 42.2,
        opexPercent: 22.2,
      },
      customer360: {
        company: "Thực phẩm Bạc Liêu",
        group: "Thực phẩm & Đồ uống · Khách hàng trọng điểm",
        revenueBillion: 0.32,
        projects: 2,
        products: "E-commerce & POS",
        since: "Từ 2024",
      },
      customerDirectory: buildCustomerDirectory(
        "EC",
        "E-commerce & POS",
        "Thực phẩm Bạc Liêu",
        "Thực phẩm & Đồ uống",
        0.32,
        113,
      ),
      contracts: {
        total: 19,
        active: 16,
        activeValueBillion: 1.5,
        revenueYtdBillion: 1.35,
      },
      usage: {
        activeUsers: 3600,
        uptimePercent: 99.94,
        avgLatencyMs: 112,
        npsScore: 66,
      },
      roadmapItems: [
        {
          version: "v3.2",
          targetDate: "02/2026",
          summary: "Đồng bộ tồn kho tức thời giữa POS và sàn thương mại điện tử",
          status: "released",
        },
        {
          version: "v3.3",
          targetDate: "05/2026",
          summary: "Chương trình khách hàng thân thiết đa chuỗi và hóa đơn điện tử",
          status: "planned",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 6 },
        { label: "Phụ lục & Gói cước", count: 3 },
        { label: "Biên bản nghiệm thu", count: 5 },
        { label: "Hóa đơn chứng từ", count: 8 },
      ],
    },
    {
      id: "ai-chatbot",
      code: "AI",
      name: "AI Chatbot",
      description: "Trợ lý AI cho CSKH, tư vấn bán hàng, tra cứu và tự động hóa nghiệp vụ",
      group: "Data & AI",
      status: "deploying",
      pricingModel: "Thuê bao + theo lượt hội thoại",
      version: "v1.9",
      versionDate: "02/2026",
      roadmap: "v2.0 (04/2026)",
      customers: 12,
      customerGrowthPercent: 29.4,
      newCustomersYtd: 2,
      newCustomersGrowthPercent: 28.0,
      renewalDue: 3,
      churned: 1,
      churnedDeltaPercent: -18.0,
      revenueBillion: 1.1,
      revenueGrowthPercent: 35.1,
      mrrMillion: 92,
      mrrGrowthPercent: 33.4,
      arrBillion: 1.1,
      arrGrowthPercent: 35.1,
      marginPercent: 33.0,
      marginDeltaPoints: 7.4,
      revenueSharePercent: 8,
      customerSharePercent: 8,
      monthlyRevenueBillion: [0.05, 0.06, 0.07, 0.08, 0.08, 0.09, 0.1, 0.1, 0.11, 0.11, 0.12, 0.13],
      monthlyMarginPercent: [25, 26, 27, 27.8, 28.5, 29.2, 30, 30.8, 31.4, 32, 32.5, 33],
      packageMix: [
        { label: "Enterprise", value: 42 },
        { label: "Professional", value: 33 },
        { label: "Standard", value: 18 },
        { label: "Basic", value: 7 },
      ],
      industryMix: [
        { label: "Thương mại & Dịch vụ", value: 36 },
        { label: "Tài chính", value: 24 },
        { label: "Sản xuất", value: 20 },
        { label: "Khác", value: 20 },
      ],
      pnl: {
        revenueBillion: 1.1,
        directCostBillion: 0.49,
        opexBillion: 0.25,
        profitBillion: 0.36,
        marginPercent: 33.0,
        directCostPercent: 44.5,
        opexPercent: 22.7,
      },
      customer360: {
        company: "MebiEco",
        group: "AIoT Thủy sản · Khách hàng trọng điểm",
        revenueBillion: 0.28,
        projects: 2,
        products: "AI Chatbot, Context Hub",
        since: "Từ 2025",
      },
      customerDirectory: buildCustomerDirectory(
        "AI",
        "AI Chatbot",
        "MebiEco",
        "AIoT Thủy sản",
        0.28,
        92,
      ),
      contracts: {
        total: 14,
        active: 12,
        activeValueBillion: 1.25,
        revenueYtdBillion: 1.1,
      },
      usage: {
        activeUsers: 4500,
        uptimePercent: 99.91,
        avgLatencyMs: 240,
        npsScore: 74,
      },
      roadmapItems: [
        {
          version: "v1.9",
          targetDate: "02/2026",
          summary: "Hỗ trợ đa mô hình LLM và tự động chuyển tiếp nhân viên tư vấn",
          status: "released",
        },
        {
          version: "v2.0",
          targetDate: "04/2026",
          summary: "Voicebot tiếng Việt thời gian thực và kiểm soát chi phí token",
          status: "inProgress",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 5 },
        { label: "Phụ lục & Gói cước", count: 3 },
        { label: "Biên bản nghiệm thu", count: 4 },
        { label: "Hóa đơn chứng từ", count: 7 },
      ],
    },
    {
      id: "context-hub",
      code: "CH",
      name: "Context Hub",
      description: "Lưu trữ tri thức doanh nghiệp và ngữ cảnh cho các ứng dụng AI",
      group: "Data & AI",
      status: "developing",
      pricingModel: "Thuê bao (theo kho tri thức)",
      version: "v1.4",
      versionDate: "02/2026",
      roadmap: "v1.5 (05/2026)",
      customers: 10,
      customerGrowthPercent: 26.0,
      newCustomersYtd: 1,
      newCustomersGrowthPercent: 25.0,
      renewalDue: 2,
      churned: 0,
      churnedDeltaPercent: -30.0,
      revenueBillion: 0.8,
      revenueGrowthPercent: 31.0,
      mrrMillion: 67,
      mrrGrowthPercent: 29.0,
      arrBillion: 0.8,
      arrGrowthPercent: 31.0,
      marginPercent: 34.5,
      marginDeltaPoints: 5.8,
      revenueSharePercent: 6,
      customerSharePercent: 6,
      monthlyRevenueBillion: [
        0.04, 0.04, 0.04, 0.05, 0.06, 0.06, 0.07, 0.08, 0.08, 0.09, 0.09, 0.1,
      ],
      monthlyMarginPercent: [28, 28.8, 29.4, 30, 30.6, 31.3, 32, 32.5, 33, 33.6, 34.1, 34.5],
      packageMix: [
        { label: "Enterprise", value: 55 },
        { label: "Professional", value: 28 },
        { label: "Standard", value: 12 },
        { label: "Basic", value: 5 },
      ],
      industryMix: [
        { label: "AI & Hạ tầng số", value: 38 },
        { label: "Tài chính", value: 26 },
        { label: "Nhà nước", value: 20 },
        { label: "Khác", value: 16 },
      ],
      pnl: {
        revenueBillion: 0.8,
        directCostBillion: 0.35,
        opexBillion: 0.17,
        profitBillion: 0.28,
        marginPercent: 34.5,
        directCostPercent: 43.8,
        opexPercent: 21.2,
      },
      customer360: {
        company: "Cảng Sài Gòn Logistics",
        group: "Logistics · Khách hàng tiên phong",
        revenueBillion: 0.22,
        projects: 1,
        products: "Context Hub",
        since: "Từ 2025",
      },
      customerDirectory: buildCustomerDirectory(
        "CH",
        "Context Hub",
        "Cảng Sài Gòn Logistics",
        "Hạ tầng & Logistics",
        0.22,
        67,
      ),
      contracts: {
        total: 11,
        active: 10,
        activeValueBillion: 0.95,
        revenueYtdBillion: 0.8,
      },
      usage: {
        activeUsers: 1200,
        uptimePercent: 99.9,
        avgLatencyMs: 145,
        npsScore: 70,
      },
      roadmapItems: [
        {
          version: "v1.4",
          targetDate: "02/2026",
          summary: "Phân quyền tài liệu theo phòng ban cho truy vấn RAG",
          status: "released",
        },
        {
          version: "v1.5",
          targetDate: "05/2026",
          summary: "Tự động đồng bộ kho tri thức từ SharePoint và Google Drive",
          status: "inProgress",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 4 },
        { label: "Phụ lục & Gói cước", count: 2 },
        { label: "Biên bản nghiệm thu", count: 3 },
        { label: "Hóa đơn chứng từ", count: 5 },
      ],
    },
    {
      id: "smart-contract",
      code: "SC",
      name: "Smart Contract",
      description: "Quản lý hợp đồng, phê duyệt và tự động hóa quy trình (e-Contract & Workflow)",
      group: "Business Platform",
      status: "active",
      pricingModel: "Thuê bao + theo số hợp đồng ký",
      version: "v2.5",
      versionDate: "01/2026",
      roadmap: "v2.6 (04/2026)",
      customers: 8,
      customerGrowthPercent: 14.5,
      newCustomersYtd: 1,
      newCustomersGrowthPercent: 11.0,
      renewalDue: 1,
      churned: 0,
      churnedDeltaPercent: -14.0,
      revenueBillion: 0.55,
      revenueGrowthPercent: 18.7,
      mrrMillion: 46,
      mrrGrowthPercent: 17.2,
      arrBillion: 0.55,
      arrGrowthPercent: 18.7,
      marginPercent: 38.8,
      marginDeltaPoints: 4.1,
      revenueSharePercent: 4,
      customerSharePercent: 5,
      monthlyRevenueBillion: [
        0.02, 0.02, 0.02, 0.03, 0.03, 0.05, 0.05, 0.06, 0.06, 0.07, 0.07, 0.07,
      ],
      monthlyMarginPercent: [34, 34.6, 35.1, 35.6, 36.1, 36.5, 37, 37.4, 37.8, 38.2, 38.5, 38.8],
      packageMix: [
        { label: "Enterprise", value: 38 },
        { label: "Professional", value: 32 },
        { label: "Standard", value: 20 },
        { label: "Basic", value: 10 },
      ],
      industryMix: [
        { label: "Thương mại & Dịch vụ", value: 34 },
        { label: "Sản xuất", value: 26 },
        { label: "Logistics", value: 22 },
        { label: "Khác", value: 18 },
      ],
      pnl: {
        revenueBillion: 0.55,
        directCostBillion: 0.22,
        opexBillion: 0.12,
        profitBillion: 0.21,
        marginPercent: 38.8,
        directCostPercent: 40.0,
        opexPercent: 21.8,
      },
      customer360: {
        company: "Thủy sản Quốc Việt",
        group: "Nông nghiệp & Thủy sản · Khách hàng trọng điểm",
        revenueBillion: 0.18,
        projects: 1,
        products: "Smart Contract, CRM",
        since: "Từ 2024",
      },
      customerDirectory: buildCustomerDirectory(
        "SC",
        "Smart Contract",
        "Thủy sản Quốc Việt",
        "Nông nghiệp & Thủy sản",
        0.18,
        46,
      ),
      contracts: {
        total: 9,
        active: 8,
        activeValueBillion: 0.65,
        revenueYtdBillion: 0.55,
      },
      usage: {
        activeUsers: 1900,
        uptimePercent: 99.96,
        avgLatencyMs: 105,
        npsScore: 69,
      },
      roadmapItems: [
        {
          version: "v2.5",
          targetDate: "01/2026",
          summary: "Ký số từ xa tích hợp VNPT-CA, Viettel-CA và lưu vết pháp lý",
          status: "released",
        },
        {
          version: "v2.6",
          targetDate: "04/2026",
          summary: "AI rà soát điều khoản rủi ro và nhắc hạn gia hạn tự động",
          status: "planned",
        },
      ],
      documents: [
        { label: "Hợp đồng thuê bao", count: 5 },
        { label: "Phụ lục & Gói cước", count: 2 },
        { label: "Biên bản nghiệm thu", count: 4 },
        { label: "Hóa đơn chứng từ", count: 6 },
      ],
    },
  ],
};
