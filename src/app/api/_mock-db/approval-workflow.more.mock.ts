import type {
  ContractApproval,
  QuotationCategory,
  QuotationItem,
  StepStatus,
  WorkflowProcess,
} from "@/features/approval-workflows";

const D: StepStatus = "done";
const I: StepStatus = "in_progress";
const P: StepStatus = "pending";

/** Hạng mục báo giá, số tiền tính bằng triệu đồng. */
const item = (name: string, category: QuotationCategory, million: number): QuotationItem => ({
  name,
  category,
  amount: million * 1_000_000,
});

interface Spec {
  id: number;
  customerName: string;
  title: string;
  steps: [StepStatus, StepStatus, StepStatus, StepStatus, StepStatus];
  received: string;
  owner: string;
  contact: string;
  requirement: string;
  documents?: WorkflowProcess["documents"];
  items?: QuotationItem[];
  sentDate?: string;
  contract?: { no: string; approval: ContractApproval; approver: string; signed?: string };
  deployment?: WorkflowProcess["deployment"];
}

const build = (s: Spec): WorkflowProcess => ({
  id: s.id,
  code: `WF-2026-${String(s.id).padStart(3, "0")}`,
  customerName: s.customerName,
  title: s.title,
  stepStatus: {
    PROPOSAL: s.steps[0],
    DOCUMENTS: s.steps[1],
    QUOTATION: s.steps[2],
    CONTRACT: s.steps[3],
    DEPLOYMENT: s.steps[4],
  },
  proposal: {
    receivedDate: s.received,
    contactPerson: s.contact,
    requirement: s.requirement,
    owner: s.owner,
  },
  documents: s.documents ?? [],
  quotation: { items: s.items ?? [], sentDate: s.sentDate ?? "", validDays: 30 },
  contract: {
    contractNo: s.contract?.no ?? "",
    signedDate: s.contract?.signed ?? "",
    approvalStatus: s.contract?.approval ?? "draft",
    approver: s.contract?.approver ?? "",
  },
  deployment: s.deployment ?? { projectName: "", manager: "", startDate: "", plannedEndDate: "" },
});

/** MOCK 6.4 — 10 hồ sơ bổ sung, trải đều các bước và trạng thái duyệt hợp đồng. */
export const MORE_WORKFLOWS: WorkflowProcess[] = [
  build({
    id: 5,
    customerName: "Bệnh viện Tâm Đức",
    title: "Hồ sơ bệnh án điện tử",
    steps: [D, D, D, D, I],
    received: "2026-06-05",
    owner: "Nguyễn Minh Khoa",
    contact: "BS. Hoa — Phó giám đốc",
    requirement: "Số hoá hồ sơ bệnh án, liên thông kết quả xét nghiệm giữa các khoa.",
    documents: [
      { name: "Tài liệu giải pháp", status: "final" },
      { name: "Quy trình bảo mật dữ liệu", status: "final" },
      { name: "Kế hoạch đào tạo", status: "final" },
    ],
    items: [
      item("Phát triển & tích hợp", "PERSONNEL", 980),
      item("Máy chủ & lưu trữ", "INFRASTRUCTURE_CLOUD", 420),
      item("Thiết bị đầu cuối", "EQUIPMENT_IOT", 260),
      item("Hỗ trợ vận hành 12 tháng", "OPERATIONS", 150),
    ],
    sentDate: "2026-07-01",
    contract: {
      no: "HD-2026/TD-021",
      approval: "approved",
      approver: "Trần Thu Hà",
      signed: "2026-07-28",
    },
    deployment: {
      projectName: "Hồ sơ bệnh án điện tử Tâm Đức",
      manager: "Phạm Đức Anh",
      startDate: "2026-08-10",
      plannedEndDate: "2027-02-28",
    },
  }),
  build({
    id: 6,
    customerName: "Thép Đại Việt",
    title: "Giám sát năng lượng nhà máy bằng IoT",
    steps: [D, D, I, P, P],
    received: "2026-10-02",
    owner: "Lê Quốc Bảo",
    contact: "Anh Sơn — Giám đốc nhà máy",
    requirement: "Đo điện năng từng dây chuyền, cảnh báo tiêu thụ bất thường.",
    documents: [
      { name: "Đề xuất kỹ thuật", status: "final" },
      { name: "Sơ đồ lắp đặt cảm biến", status: "draft" },
    ],
    items: [
      item("Phần mềm giám sát", "PERSONNEL", 380),
      item("Cảm biến & gateway", "EQUIPMENT_IOT", 540),
      item("Cloud lưu trữ dữ liệu", "INFRASTRUCTURE_CLOUD", 90),
    ],
  }),
  build({
    id: 7,
    customerName: "Học viện Minh Trí",
    title: "Cổng tuyển sinh trực tuyến",
    steps: [D, I, P, P, P],
    received: "2026-11-03",
    owner: "Trần Thu Hà",
    contact: "Cô Mai — Trưởng phòng đào tạo",
    requirement: "Nộp hồ sơ, xét tuyển và thông báo kết quả hoàn toàn trực tuyến.",
    documents: [
      { name: "Tài liệu phân tích yêu cầu", status: "draft" },
      { name: "Bản demo giao diện", status: "draft" },
    ],
  }),
  build({
    id: 8,
    customerName: "Chuỗi bán lẻ Hà Phát",
    title: "Quản lý chuỗi cửa hàng",
    steps: [I, P, P, P, P],
    received: "2026-11-27",
    owner: "Nguyễn Minh Khoa",
    contact: "Anh Tuấn — Giám đốc vận hành",
    requirement: "Đồng bộ tồn kho, doanh thu và nhân sự cho 42 cửa hàng.",
  }),
  build({
    id: 9,
    customerName: "Ngân hàng Sài Thịnh",
    title: "Báo cáo điều hành cho BOD",
    steps: [D, D, D, D, D],
    received: "2026-02-14",
    owner: "Lê Quốc Bảo",
    contact: "Chị Vân — Trưởng ban chiến lược",
    requirement: "Bảng điều khiển tài chính và rủi ro cập nhật theo ngày.",
    documents: [
      { name: "Tài liệu giải pháp", status: "final" },
      { name: "Phụ lục bảo mật", status: "final" },
    ],
    items: [
      item("Phát triển dashboard", "PERSONNEL", 720),
      item("Hạ tầng cloud riêng", "INFRASTRUCTURE_CLOUD", 310),
      item("Chi phí khác", "OTHER", 40),
    ],
    sentDate: "2026-03-05",
    contract: {
      no: "HD-2026/ST-003",
      approval: "approved",
      approver: "Trần Thu Hà",
      signed: "2026-03-30",
    },
    deployment: {
      projectName: "Dashboard điều hành Sài Thịnh",
      manager: "Võ Thanh Mai",
      startDate: "2026-04-10",
      plannedEndDate: "2026-09-30",
    },
  }),
  build({
    id: 10,
    customerName: "Nông sản Cửu Long",
    title: "Truy xuất nguồn gốc nông sản",
    steps: [D, D, D, I, P],
    received: "2026-09-18",
    owner: "Phạm Đức Anh",
    contact: "Anh Phước — Giám đốc",
    requirement: "Gắn mã QR cho từng lô hàng, khách tra cứu được vùng trồng và ngày thu hoạch.",
    documents: [{ name: "Tài liệu giải pháp", status: "final" }],
    items: [
      item("Phát triển hệ thống truy xuất", "PERSONNEL", 310),
      item("Máy in & thiết bị quét mã", "EQUIPMENT_IOT", 120),
    ],
    sentDate: "2026-10-08",
    contract: { no: "HD-2026/CL-011", approval: "rejected", approver: "Lê Quốc Bảo" },
  }),
  build({
    id: 11,
    customerName: "Logistics Nam Việt",
    title: "Tối ưu tuyến giao hàng",
    steps: [D, I, P, P, P],
    received: "2026-11-10",
    owner: "Võ Thanh Mai",
    contact: "Anh Đạt — Trưởng điều phối",
    requirement: "Gợi ý tuyến giao hàng ngắn nhất, giảm 15% chi phí nhiên liệu.",
    documents: [{ name: "Đề xuất thuật toán", status: "draft" }],
  }),
  build({
    id: 12,
    customerName: "Khách sạn Biển Xanh",
    title: "Hệ thống đặt phòng và CRM",
    steps: [D, D, D, D, I],
    received: "2026-07-22",
    owner: "Trần Thu Hà",
    contact: "Chị Hạnh — Giám đốc kinh doanh",
    requirement: "Đặt phòng trực tuyến, tích hợp cổng thanh toán và chăm sóc khách quay lại.",
    documents: [
      { name: "Tài liệu giải pháp", status: "final" },
      { name: "Phạm vi tích hợp thanh toán", status: "final" },
    ],
    items: [
      item("Phát triển hệ thống", "PERSONNEL", 540),
      item("Hạ tầng cloud", "INFRASTRUCTURE_CLOUD", 130),
      item("Vận hành & hỗ trợ", "OPERATIONS", 80),
    ],
    sentDate: "2026-08-12",
    contract: {
      no: "HD-2026/BX-009",
      approval: "approved",
      approver: "Lê Quốc Bảo",
      signed: "2026-09-05",
    },
    deployment: {
      projectName: "Đặt phòng & CRM Biển Xanh",
      manager: "Phạm Đức Anh",
      startDate: "2026-09-20",
      plannedEndDate: "2027-01-31",
    },
  }),
  build({
    id: 13,
    customerName: "Điện lực Phương Đông",
    title: "Đồng hồ điện thông minh",
    steps: [D, D, I, P, P],
    received: "2026-10-15",
    owner: "Lê Quốc Bảo",
    contact: "Anh Thành — Trưởng ban kỹ thuật",
    requirement: "Đọc chỉ số từ xa, cảnh báo mất điện theo khu vực.",
    documents: [
      { name: "Đề xuất kỹ thuật", status: "final" },
      { name: "Báo cáo khảo sát hiện trạng", status: "final" },
    ],
    items: [
      item("Nền tảng thu thập dữ liệu", "PERSONNEL", 660),
      item("Thiết bị đo & truyền tin", "EQUIPMENT_IOT", 1_150),
      item("Hạ tầng cloud", "INFRASTRUCTURE_CLOUD", 200),
      item("Hỗ trợ vận hành", "OPERATIONS", 120),
    ],
  }),
  build({
    id: 14,
    customerName: "Tập đoàn Gốm Việt",
    title: "Chuyển đổi số sản xuất",
    steps: [I, P, P, P, P],
    received: "2026-11-30",
    owner: "Nguyễn Minh Khoa",
    contact: "Chị Linh — Phó tổng giám đốc",
    requirement: "",
  }),
];
