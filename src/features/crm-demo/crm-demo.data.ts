/** Số liệu minh họa cho phân hệ Đối tác & Khách hàng. Chưa nối API. */

export type CrmPriority = "high" | "medium";
export type CrmPipelineStage = "discover" | "evaluate" | "propose" | "negotiate";
export type CrmWorkflowStep = "qualify" | "proposal" | "negotiate" | "contract";

export interface CrmLeadActivity {
  id: string;
  date: string;
  content: string;
}

export interface CrmLead {
  id: string;
  company: string;
  sector: string;
  need: string;
  priority: CrmPriority;
  source: string;
  owner: string;
  valueBillion: number;
  recommendedProducts: string;
  recommendedDocs: string;
  recommendedPackage: string;
  activities: readonly CrmLeadActivity[];
  opportunityId: string | null;
}

export interface CrmTodoItem {
  id: string;
  title: string;
  dueDate: string;
}

export interface CrmOpportunity {
  id: string;
  company: string;
  pipelineStage: CrmPipelineStage;
  workflowStep: CrmWorkflowStep;
  valueBillion: number;
  probability: number;
  owner: string;
  industry: string;
  packageName: string;
  products: string;
  attachments: string;
  todos: readonly CrmTodoItem[];
}

export interface CrmCustomer {
  id: string;
  company: string;
  industry: string;
  owner: string;
  revenueBillion: number;
  isNew: boolean;
  status: "active" | "expanding";
  contracts: number;
  projects: number;
  saasCount: number;
  saas: string;
  supportOpen: number;
  crossSellCount: number;
  crossSell: string;
}

export const CRM_FUNNEL = {
  leads: 136,
  highPriorityLeads: 48,
  opportunities: 42,
  customers: 56,
  leadToOpportunityRate: 30.9,
  opportunityToCustomerRate: 57.1,
  pipelineBillion: 18.5,
  avgProbability: 70,
  customerRevenueBillion: 48.6,
  newCustomers: 8,
} as const;

export const CRM_PIPELINE_SUMMARY: readonly {
  stage: CrmPipelineStage;
  count: number;
  valueBillion: number;
}[] = [
  { stage: "discover", count: 10, valueBillion: 3.2 },
  { stage: "evaluate", count: 6, valueBillion: 1.8 },
  { stage: "propose", count: 12, valueBillion: 6.5 },
  { stage: "negotiate", count: 5, valueBillion: 4.0 },
];

export const CRM_WORKFLOW_STEPS: readonly CrmWorkflowStep[] = [
  "qualify",
  "proposal",
  "negotiate",
  "contract",
];

export const CRM_LEADS: readonly CrmLead[] = [
  {
    id: "lead-nasrin",
    company: "Nasrin Corporation",
    sector: "AI & Hạ tầng số",
    need: "Trung tâm dữ liệu AI (AI Data Center)",
    priority: "high",
    source: "Website",
    owner: "Nguyễn Minh Quân",
    valueBillion: 18.5,
    recommendedProducts: "MebiOS, Data Warehouse",
    recommendedDocs: "Hồ sơ năng lực, Kiến trúc giải pháp, Đề xuất thương mại",
    recommendedPackage: "Enterprise (18,5 tỷ)",
    activities: [
      {
        id: "act-1",
        date: "28/11/2026",
        content: "Gửi bản kiến trúc sơ bộ AI Data Center và đề xuất gói Enterprise",
      },
      {
        id: "act-2",
        date: "24/11/2026",
        content: "Họp khảo sát nhu cầu hạ tầng cùng Giám đốc Công nghệ Nasrin Corporation",
      },
    ],
    opportunityId: "opty-nasrin",
  },
  {
    id: "lead-quocviet",
    company: "Thủy sản Quốc Việt",
    sector: "Chế biến thủy sản",
    need: "ERP & Truy xuất nguồn gốc xuất khẩu",
    priority: "medium",
    source: "Hội thảo ngành",
    owner: "Lê Thảo Chi",
    valueBillion: 4.6,
    recommendedProducts: "MebiERP, IoT Factory",
    recommendedDocs: "Hồ sơ năng lực, Tài liệu điển hình ngành Chế biến",
    recommendedPackage: "Growth (4,6 tỷ)",
    activities: [
      {
        id: "act-3",
        date: "26/11/2026",
        content: "Trình diễn quy trình quản trị xưởng chế biến và kho lạnh tự động",
      },
      {
        id: "act-4",
        date: "20/11/2026",
        content: "Tiếp nhận yêu cầu tại hội thảo Chuyển đổi số Nông nghiệp 2026",
      },
    ],
    opportunityId: null,
  },
  {
    id: "lead-baclieu",
    company: "Thực phẩm Bạc Liêu",
    sector: "Thực phẩm & Đồ uống",
    need: "Nền tảng vận hành & Báo cáo Ban Điều Hành",
    priority: "high",
    source: "Đối tác giới thiệu",
    owner: "Trần Quốc Bình",
    valueBillion: 6.2,
    recommendedProducts: "MebiOS, BOD Dashboard",
    recommendedDocs: "Hồ sơ năng lực, Kiến trúc tổng thể",
    recommendedPackage: "Business Plus (6,2 tỷ)",
    activities: [
      {
        id: "act-5",
        date: "27/11/2026",
        content: "Thống nhất phạm vi tích hợp dữ liệu tài chính và sản xuất theo ca",
      },
      {
        id: "act-6",
        date: "19/11/2026",
        content: "Ban Giám đốc giới thiệu và đặt lịch khảo sát hiện trạng nhà máy",
      },
    ],
    opportunityId: null,
  },
];

export const CRM_OPPORTUNITIES: readonly CrmOpportunity[] = [
  {
    id: "opty-mekong",
    company: "Bán lẻ Mekong",
    pipelineStage: "discover",
    workflowStep: "qualify",
    valueBillion: 1.6,
    probability: 30,
    owner: "Phạm Hoàng Nam",
    industry: "Bán lẻ đa kênh",
    packageName: "Standard",
    products: "MebiOS, POS Sync",
    attachments: "Hồ sơ năng lực, Bảng khảo sát hệ thống",
    todos: [
      { id: "td-m1", title: "Khảo sát chuỗi 18 cửa hàng tại Cần Thơ", dueDate: "04/12/2026" },
      { id: "td-m2", title: "Xác nhận ngân sách dự kiến Quý 1/2027", dueDate: "08/12/2026" },
    ],
  },
  {
    id: "opty-viettel",
    company: "Viettel IDC",
    pipelineStage: "evaluate",
    workflowStep: "proposal",
    valueBillion: 1.8,
    probability: 45,
    owner: "Lê Thảo Chi",
    industry: "Trung tâm dữ liệu",
    packageName: "Enterprise",
    products: "Data Warehouse, AI Monitor",
    attachments: "Kiến trúc kỹ thuật, Danh mục kiểm tra bảo mật",
    todos: [
      {
        id: "td-v1",
        title: "Hoàn thành đánh giá an toàn thông tin cấp độ 3",
        dueDate: "03/12/2026",
      },
      { id: "td-v2", title: "Chốt mô hình triển khai tại chỗ (On-Premise)", dueDate: "06/12/2026" },
    ],
  },
  {
    id: "opty-nasrin",
    company: "Nasrin Corporation",
    pipelineStage: "propose",
    workflowStep: "negotiate",
    valueBillion: 18.5,
    probability: 70,
    owner: "Nguyễn Minh Quân",
    industry: "AI & Hạ tầng số",
    packageName: "Enterprise",
    products: "MebiOS, Data Warehouse",
    attachments: "Hồ sơ năng lực, Kiến trúc giải pháp, Đề xuất thương mại",
    todos: [
      {
        id: "td-n1",
        title: "Trình bày bản đề xuất thương mại trước Ban Điều Hành Nasrin",
        dueDate: "02/12/2026",
      },
      {
        id: "td-n2",
        title: "Chốt cam kết SLA và lộ trình triển khai 2 giai đoạn",
        dueDate: "05/12/2026",
      },
    ],
  },
  {
    id: "opty-hoaphat",
    company: "Hòa Phát Logistics",
    pipelineStage: "negotiate",
    workflowStep: "contract",
    valueBillion: 4.0,
    probability: 85,
    owner: "Trần Quốc Bình",
    industry: "Logistics",
    packageName: "Enterprise",
    products: "MebiOS, Fleet Analytics",
    attachments: "Đề xuất thương mại v2, Dự thảo hợp đồng",
    todos: [
      {
        id: "td-h1",
        title: "Rà soát điều khoản thanh toán cùng phòng pháp chế",
        dueDate: "01/12/2026",
      },
      {
        id: "td-h2",
        title: "Ký biên bản chốt phạm vi trước khi ký hợp đồng chính thức",
        dueDate: "04/12/2026",
      },
    ],
  },
];

export const CRM_CUSTOMERS: readonly CrmCustomer[] = [
  {
    id: "cus-nasrin",
    company: "Nasrin Corporation",
    industry: "AI & Hạ tầng số",
    owner: "Nguyễn Minh Quân",
    revenueBillion: 12.4,
    isNew: false,
    status: "expanding",
    contracts: 2,
    projects: 1,
    saasCount: 2,
    saas: "MebiOS, Data Warehouse",
    supportOpen: 3,
    crossSellCount: 2,
    crossSell: "AI Governance, BOD Mobile",
  },
  {
    id: "cus-minhlong",
    company: "Thép Minh Long",
    industry: "Sản xuất công nghiệp",
    owner: "Lê Thảo Chi",
    revenueBillion: 8.1,
    isNew: true,
    status: "active",
    contracts: 1,
    projects: 1,
    saasCount: 1,
    saas: "MebiERP",
    supportOpen: 1,
    crossSellCount: 1,
    crossSell: "Data Warehouse",
  },
  {
    id: "cus-saigonport",
    company: "Cảng Sài Gòn Logistics",
    industry: "Cảng biển & Logistics",
    owner: "Trần Quốc Bình",
    revenueBillion: 6.6,
    isNew: false,
    status: "active",
    contracts: 3,
    projects: 2,
    saasCount: 2,
    saas: "CDP, Fleet Analytics",
    supportOpen: 0,
    crossSellCount: 1,
    crossSell: "MebiOS",
  },
  {
    id: "cus-deltabank",
    company: "Ngân hàng Delta",
    industry: "Tài chính & Ngân hàng",
    owner: "Phạm Hoàng Nam",
    revenueBillion: 5.2,
    isNew: true,
    status: "expanding",
    contracts: 1,
    projects: 1,
    saasCount: 1,
    saas: "CRM Analytics",
    supportOpen: 2,
    crossSellCount: 2,
    crossSell: "Data Warehouse, AI Copilot",
  },
];

export interface CrmBundle {
  funnel: typeof CRM_FUNNEL;
  pipelineSummary: typeof CRM_PIPELINE_SUMMARY;
  workflowSteps: typeof CRM_WORKFLOW_STEPS;
  leads: typeof CRM_LEADS;
  opportunities: typeof CRM_OPPORTUNITIES;
  customers: typeof CRM_CUSTOMERS;
}

/** Gói dữ liệu mock trả qua `/api/mock/crm` (BE chưa có API CRM). */
export const CRM_BUNDLE: CrmBundle = {
  funnel: CRM_FUNNEL,
  pipelineSummary: CRM_PIPELINE_SUMMARY,
  workflowSteps: CRM_WORKFLOW_STEPS,
  leads: CRM_LEADS,
  opportunities: CRM_OPPORTUNITIES,
  customers: CRM_CUSTOMERS,
};
