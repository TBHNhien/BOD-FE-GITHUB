export type SaasProductStatus = "active" | "deploying" | "developing";

export interface SaasShareItem {
  label: string;
  value: number;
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

export const SAAS_MOCK: SaasMockBundle = {
  year: 2026,
  compareYear: 2025,
  summary: {
    totalProducts: 8,
    totalCustomers: 368,
    customerGrowthPercent: 17.3,
    totalRevenueBillion: 3670,
    revenueGrowthPercent: 24.5,
    mrrMillion: 306,
    mrrGrowthPercent: 26.8,
    arrBillion: 3670,
    arrGrowthPercent: 24.5,
  },
  monthlyRevenueBillion: [145, 168, 190, 215, 240, 275, 310, 345, 385, 425, 465, 507],
  monthlyGrowthPercent: [14, 16, 17, 18, 20, 21, 22, 23, 24, 24.5, 25.2, 26.1],
  customerStatus: {
    active: 368,
    newCustomers: 54,
    renewalDue: 72,
    churned: 18,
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
      customers: 96,
      customerGrowthPercent: 18.5,
      newCustomersYtd: 14,
      newCustomersGrowthPercent: 16.7,
      renewalDue: 12,
      churned: 3,
      churnedDeltaPercent: -25.0,
      revenueBillion: 1028,
      revenueGrowthPercent: 28.9,
      mrrMillion: 85.7,
      mrrGrowthPercent: 26.8,
      arrBillion: 1028,
      arrGrowthPercent: 24.5,
      marginPercent: 39.5,
      marginDeltaPoints: 6.8,
      revenueSharePercent: 28,
      customerSharePercent: 26,
      monthlyRevenueBillion: [42, 48, 55, 63, 72, 82, 92, 102, 114, 126, 138, 150],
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
        revenueBillion: 1028,
        directCostBillion: 412,
        opexBillion: 210,
        profitBillion: 406,
        marginPercent: 39.5,
        directCostPercent: 40.1,
        opexPercent: 20.4,
      },
      customer360: {
        company: "Công ty CP Quốc Việt",
        group: "Nông nghiệp & Thủy sản · Khách hàng trọng điểm",
        revenueBillion: 120,
        projects: 3,
        products: "CRM, CDP",
        since: "Từ 2024",
      },
      contracts: {
        total: 112,
        active: 96,
        activeValueBillion: 780,
        revenueYtdBillion: 1028,
      },
      usage: {
        activeUsers: 14200,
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
        { label: "Hợp đồng & Phụ lục", count: 12 },
        { label: "Bảng giá & Gói sản phẩm", count: 4 },
        { label: "Tài liệu sản phẩm", count: 8 },
        { label: "Báo cáo hiệu quả (PnL)", count: 6 },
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
      customers: 63,
      customerGrowthPercent: 15.2,
      newCustomersYtd: 9,
      newCustomersGrowthPercent: 14.0,
      renewalDue: 10,
      churned: 2,
      churnedDeltaPercent: -15.0,
      revenueBillion: 661,
      revenueGrowthPercent: 24.1,
      mrrMillion: 55.1,
      mrrGrowthPercent: 22.4,
      arrBillion: 661,
      arrGrowthPercent: 24.1,
      marginPercent: 41.2,
      marginDeltaPoints: 4.5,
      revenueSharePercent: 18,
      customerSharePercent: 17,
      monthlyRevenueBillion: [30, 34, 38, 43, 48, 53, 58, 63, 68, 74, 80, 86],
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
        revenueBillion: 661,
        directCostBillion: 252,
        opexBillion: 137,
        profitBillion: 272,
        marginPercent: 41.2,
        directCostPercent: 38.1,
        opexPercent: 20.7,
      },
      customer360: {
        company: "Bán lẻ Mekong Group",
        group: "Thương mại & Dịch vụ · Khách hàng trọng điểm",
        revenueBillion: 92,
        projects: 2,
        products: "CDP, POS",
        since: "Từ 2024",
      },
      contracts: {
        total: 74,
        active: 63,
        activeValueBillion: 520,
        revenueYtdBillion: 661,
      },
      usage: {
        activeUsers: 6850,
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
        { label: "Hợp đồng & Phụ lục", count: 9 },
        { label: "Bảng giá & Gói sản phẩm", count: 3 },
        { label: "Tài liệu sản phẩm", count: 7 },
        { label: "Báo cáo hiệu quả (PnL)", count: 5 },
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
      customers: 56,
      customerGrowthPercent: 14.3,
      newCustomersYtd: 8,
      newCustomersGrowthPercent: 12.5,
      renewalDue: 11,
      churned: 3,
      churnedDeltaPercent: -10.0,
      revenueBillion: 514,
      revenueGrowthPercent: 20.6,
      mrrMillion: 42.8,
      mrrGrowthPercent: 19.5,
      arrBillion: 514,
      arrGrowthPercent: 20.6,
      marginPercent: 37.8,
      marginDeltaPoints: 3.9,
      revenueSharePercent: 14,
      customerSharePercent: 15,
      monthlyRevenueBillion: [24, 27, 30, 34, 38, 42, 46, 50, 54, 58, 62, 67],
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
        revenueBillion: 514,
        directCostBillion: 210,
        opexBillion: 110,
        profitBillion: 194,
        marginPercent: 37.8,
        directCostPercent: 40.9,
        opexPercent: 21.4,
      },
      customer360: {
        company: "Thép Minh Long",
        group: "Sản xuất · Khách hàng trọng điểm",
        revenueBillion: 78,
        projects: 2,
        products: "KPI & HRM",
        since: "Từ 2023",
      },
      contracts: {
        total: 66,
        active: 56,
        activeValueBillion: 410,
        revenueYtdBillion: 514,
      },
      usage: {
        activeUsers: 18400,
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
        { label: "Hợp đồng & Phụ lục", count: 8 },
        { label: "Bảng giá & Gói sản phẩm", count: 3 },
        { label: "Tài liệu sản phẩm", count: 6 },
        { label: "Báo cáo hiệu quả (PnL)", count: 4 },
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
      customers: 42,
      customerGrowthPercent: 21.0,
      newCustomersYtd: 7,
      newCustomersGrowthPercent: 22.0,
      renewalDue: 9,
      churned: 2,
      churnedDeltaPercent: -20.0,
      revenueBillion: 440,
      revenueGrowthPercent: 27.8,
      mrrMillion: 36.7,
      mrrGrowthPercent: 25.6,
      arrBillion: 440,
      arrGrowthPercent: 27.8,
      marginPercent: 36.4,
      marginDeltaPoints: 5.1,
      revenueSharePercent: 12,
      customerSharePercent: 12,
      monthlyRevenueBillion: [20, 23, 26, 29, 32, 36, 40, 44, 48, 52, 56, 61],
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
        revenueBillion: 440,
        directCostBillion: 185,
        opexBillion: 95,
        profitBillion: 160,
        marginPercent: 36.4,
        directCostPercent: 42.0,
        opexPercent: 21.6,
      },
      customer360: {
        company: "Ngân hàng Delta",
        group: "Tài chính · Khách hàng trọng điểm",
        revenueBillion: 86,
        projects: 3,
        products: "Data Warehouse, Context Hub",
        since: "Từ 2024",
      },
      contracts: {
        total: 48,
        active: 42,
        activeValueBillion: 360,
        revenueYtdBillion: 440,
      },
      usage: {
        activeUsers: 4200,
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
        { label: "Hợp đồng & Phụ lục", count: 7 },
        { label: "Bảng giá & Gói sản phẩm", count: 2 },
        { label: "Tài liệu sản phẩm", count: 9 },
        { label: "Báo cáo hiệu quả (PnL)", count: 4 },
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
      customers: 40,
      customerGrowthPercent: 16.0,
      newCustomersYtd: 6,
      newCustomersGrowthPercent: 15.0,
      renewalDue: 10,
      churned: 3,
      churnedDeltaPercent: -12.0,
      revenueBillion: 367,
      revenueGrowthPercent: 22.4,
      mrrMillion: 30.6,
      mrrGrowthPercent: 21.0,
      arrBillion: 367,
      arrGrowthPercent: 22.4,
      marginPercent: 35.1,
      marginDeltaPoints: 3.2,
      revenueSharePercent: 10,
      customerSharePercent: 11,
      monthlyRevenueBillion: [18, 20, 22, 25, 28, 31, 34, 37, 40, 43, 46, 50],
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
        revenueBillion: 367,
        directCostBillion: 156,
        opexBillion: 82,
        profitBillion: 129,
        marginPercent: 35.1,
        directCostPercent: 42.5,
        opexPercent: 22.3,
      },
      customer360: {
        company: "Thực phẩm Bạc Liêu",
        group: "Thực phẩm & Đồ uống · Khách hàng trọng điểm",
        revenueBillion: 54,
        projects: 2,
        products: "E-commerce & POS",
        since: "Từ 2024",
      },
      contracts: {
        total: 46,
        active: 40,
        activeValueBillion: 295,
        revenueYtdBillion: 367,
      },
      usage: {
        activeUsers: 9600,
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
        { label: "Hợp đồng & Phụ lục", count: 6 },
        { label: "Bảng giá & Gói sản phẩm", count: 3 },
        { label: "Tài liệu sản phẩm", count: 5 },
        { label: "Báo cáo hiệu quả (PnL)", count: 4 },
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
      customers: 28,
      customerGrowthPercent: 29.4,
      newCustomersYtd: 5,
      newCustomersGrowthPercent: 28.0,
      renewalDue: 7,
      churned: 2,
      churnedDeltaPercent: -18.0,
      revenueBillion: 294,
      revenueGrowthPercent: 35.1,
      mrrMillion: 24.5,
      mrrGrowthPercent: 33.4,
      arrBillion: 294,
      arrGrowthPercent: 35.1,
      marginPercent: 33.0,
      marginDeltaPoints: 7.4,
      revenueSharePercent: 8,
      customerSharePercent: 8,
      monthlyRevenueBillion: [12, 14, 17, 20, 23, 26, 29, 33, 37, 41, 45, 50],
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
        revenueBillion: 294,
        directCostBillion: 132,
        opexBillion: 65,
        profitBillion: 97,
        marginPercent: 33.0,
        directCostPercent: 44.9,
        opexPercent: 22.1,
      },
      customer360: {
        company: "Nasrin Corporation",
        group: "AI & Hạ tầng số · Khách hàng trọng điểm",
        revenueBillion: 68,
        projects: 2,
        products: "AI Chatbot, Context Hub",
        since: "Từ 2025",
      },
      contracts: {
        total: 32,
        active: 28,
        activeValueBillion: 240,
        revenueYtdBillion: 294,
      },
      usage: {
        activeUsers: 11500,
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
        { label: "Hợp đồng & Phụ lục", count: 5 },
        { label: "Bảng giá & Gói sản phẩm", count: 3 },
        { label: "Tài liệu sản phẩm", count: 7 },
        { label: "Báo cáo hiệu quả (PnL)", count: 3 },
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
      customers: 22,
      customerGrowthPercent: 26.0,
      newCustomersYtd: 3,
      newCustomersGrowthPercent: 25.0,
      renewalDue: 6,
      churned: 1,
      churnedDeltaPercent: -30.0,
      revenueBillion: 220,
      revenueGrowthPercent: 31.0,
      mrrMillion: 18.3,
      mrrGrowthPercent: 29.0,
      arrBillion: 220,
      arrGrowthPercent: 31.0,
      marginPercent: 34.5,
      marginDeltaPoints: 5.8,
      revenueSharePercent: 6,
      customerSharePercent: 6,
      monthlyRevenueBillion: [9, 11, 13, 15, 17, 19, 22, 25, 28, 31, 34, 38],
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
        revenueBillion: 220,
        directCostBillion: 96,
        opexBillion: 48,
        profitBillion: 76,
        marginPercent: 34.5,
        directCostPercent: 43.6,
        opexPercent: 21.8,
      },
      customer360: {
        company: "Cảng Sài Gòn Logistics",
        group: "Logistics · Khách hàng tiên phong",
        revenueBillion: 42,
        projects: 1,
        products: "Context Hub",
        since: "Từ 2025",
      },
      contracts: {
        total: 25,
        active: 22,
        activeValueBillion: 180,
        revenueYtdBillion: 220,
      },
      usage: {
        activeUsers: 3100,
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
        { label: "Hợp đồng & Phụ lục", count: 4 },
        { label: "Bảng giá & Gói sản phẩm", count: 2 },
        { label: "Tài liệu sản phẩm", count: 6 },
        { label: "Báo cáo hiệu quả (PnL)", count: 3 },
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
      customers: 21,
      customerGrowthPercent: 14.5,
      newCustomersYtd: 2,
      newCustomersGrowthPercent: 11.0,
      renewalDue: 7,
      churned: 2,
      churnedDeltaPercent: -14.0,
      revenueBillion: 147,
      revenueGrowthPercent: 18.7,
      mrrMillion: 12.3,
      mrrGrowthPercent: 17.2,
      arrBillion: 147,
      arrGrowthPercent: 18.7,
      marginPercent: 38.8,
      marginDeltaPoints: 4.1,
      revenueSharePercent: 4,
      customerSharePercent: 5,
      monthlyRevenueBillion: [7, 8, 9, 10, 11, 13, 14, 15, 17, 18, 20, 22],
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
        revenueBillion: 147,
        directCostBillion: 58,
        opexBillion: 32,
        profitBillion: 57,
        marginPercent: 38.8,
        directCostPercent: 39.5,
        opexPercent: 21.8,
      },
      customer360: {
        company: "Thủy sản Quốc Việt",
        group: "Nông nghiệp & Thủy sản · Khách hàng trọng điểm",
        revenueBillion: 31,
        projects: 1,
        products: "Smart Contract, CRM",
        since: "Từ 2024",
      },
      contracts: {
        total: 26,
        active: 21,
        activeValueBillion: 118,
        revenueYtdBillion: 147,
      },
      usage: {
        activeUsers: 5400,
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
        { label: "Hợp đồng & Phụ lục", count: 5 },
        { label: "Bảng giá & Gói sản phẩm", count: 2 },
        { label: "Tài liệu sản phẩm", count: 5 },
        { label: "Báo cáo hiệu quả (PnL)", count: 3 },
      ],
    },
  ],
};
