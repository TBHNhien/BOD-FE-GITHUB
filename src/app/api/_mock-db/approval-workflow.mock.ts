import type {
  StepStatus,
  WorkflowCreatePayload,
  WorkflowProcess,
} from "@/features/approval-workflows";

import { MORE_WORKFLOWS } from "./approval-workflow.more.mock";

const status = (
  proposal: StepStatus,
  documents: StepStatus,
  quotation: StepStatus,
  contract: StepStatus,
  deployment: StepStatus,
): WorkflowProcess["stepStatus"] => ({
  PROPOSAL: proposal,
  DOCUMENTS: documents,
  QUOTATION: quotation,
  CONTRACT: contract,
  DEPLOYMENT: deployment,
});

/** Quy trình mới: bước 1 đang xử lý, các bước sau chờ. */
export const buildEmptyWorkflow = (
  id: number,
  payload: WorkflowCreatePayload,
  today: string,
): WorkflowProcess => ({
  id,
  code: `WF-${today.slice(0, 4)}-${String(id).padStart(3, "0")}`,
  customerName: payload.customerName,
  title: payload.title,
  stepStatus: status("in_progress", "pending", "pending", "pending", "pending"),
  proposal: { receivedDate: today, contactPerson: "", requirement: "", owner: "" },
  documents: [],
  quotation: { items: [], sentDate: "", validDays: 30 },
  contract: { contractNo: "", signedDate: "", approvalStatus: "draft", approver: "" },
  deployment: { projectName: "", manager: "", startDate: "", plannedEndDate: "" },
});

/** MOCK 6.4 — 4 hồ sơ ở các bước khác nhau để duyệt giao diện. */
const BASE_WORKFLOWS: WorkflowProcess[] = [
  {
    id: 1,
    code: "WF-2026-001",
    customerName: "DAT Group",
    title: "Triển khai MebiOS cho DAT Group",
    stepStatus: status("done", "done", "done", "done", "in_progress"),
    proposal: {
      receivedDate: "2026-08-12",
      contactPerson: "Chị Lan — Giám đốc vận hành",
      requirement:
        "Số hoá quy trình điều hành, báo cáo BOD theo thời gian thực cho 6 công ty thành viên.",
      owner: "Nguyễn Minh Khoa",
    },
    documents: [
      { name: "Tài liệu giải pháp tổng thể", status: "final" },
      { name: "Phạm vi công việc (SOW)", status: "final" },
    ],
    quotation: {
      items: [
        { name: "Đội ngũ triển khai & đào tạo", category: "PERSONNEL", amount: 820_000_000 },
        { name: "Hạ tầng cloud 12 tháng", category: "INFRASTRUCTURE_CLOUD", amount: 240_000_000 },
        { name: "Thiết bị đầu cuối & IoT", category: "EQUIPMENT_IOT", amount: 180_000_000 },
        { name: "Vận hành & hỗ trợ", category: "OPERATIONS", amount: 110_000_000 },
      ],
      sentDate: "2026-09-02",
      validDays: 30,
    },
    contract: {
      contractNo: "HD-2026/DAT-014",
      signedDate: "2026-09-25",
      approvalStatus: "approved",
      approver: "Trần Thu Hà",
    },
    deployment: {
      projectName: "Triển khai MebiOS cho DAT Group",
      manager: "Phạm Đức Anh",
      startDate: "2026-10-05",
      plannedEndDate: "2027-03-31",
    },
  },
  {
    id: 2,
    code: "WF-2026-002",
    customerName: "Tập đoàn An Phát",
    title: "Hệ thống quản lý kho thông minh IoT",
    stepStatus: status("done", "done", "in_progress", "pending", "pending"),
    proposal: {
      receivedDate: "2026-10-20",
      contactPerson: "Anh Hưng — Trưởng phòng Kho vận",
      requirement: "Theo dõi tồn kho theo thời gian thực bằng cảm biến, cảnh báo hao hụt.",
      owner: "Lê Quốc Bảo",
    },
    documents: [
      { name: "Đề xuất kỹ thuật", status: "final" },
      { name: "Kế hoạch triển khai sơ bộ", status: "draft" },
    ],
    quotation: {
      items: [
        { name: "Phát triển phần mềm quản lý kho", category: "PERSONNEL", amount: 450_000_000 },
        { name: "Cảm biến & gateway", category: "EQUIPMENT_IOT", amount: 320_000_000 },
      ],
      sentDate: "",
      validDays: 30,
    },
    contract: { contractNo: "", signedDate: "", approvalStatus: "draft", approver: "" },
    deployment: { projectName: "", manager: "", startDate: "", plannedEndDate: "" },
  },
  {
    id: 3,
    code: "WF-2026-003",
    customerName: "Công ty Sao Mai",
    title: "Cổng thông tin khách hàng",
    stepStatus: status("in_progress", "pending", "pending", "pending", "pending"),
    proposal: {
      receivedDate: "2026-11-24",
      contactPerson: "Chị Thảo — Giám đốc kinh doanh",
      requirement: "",
      owner: "Nguyễn Minh Khoa",
    },
    documents: [],
    quotation: { items: [], sentDate: "", validDays: 30 },
    contract: { contractNo: "", signedDate: "", approvalStatus: "draft", approver: "" },
    deployment: { projectName: "", manager: "", startDate: "", plannedEndDate: "" },
  },
  {
    id: 4,
    code: "WF-2026-004",
    customerName: "Vinalink Logistics",
    title: "Nền tảng theo dõi vận đơn",
    stepStatus: status("done", "done", "done", "in_progress", "pending"),
    proposal: {
      receivedDate: "2026-09-10",
      contactPerson: "Anh Quân — CIO",
      requirement: "Theo dõi vận đơn đa phương thức, tích hợp hệ thống kế toán hiện có.",
      owner: "Trần Thu Hà",
    },
    documents: [{ name: "Tài liệu giải pháp", status: "final" }],
    quotation: {
      items: [
        { name: "Phát triển nền tảng", category: "PERSONNEL", amount: 600_000_000 },
        { name: "Hạ tầng cloud", category: "INFRASTRUCTURE_CLOUD", amount: 150_000_000 },
        { name: "Chi phí khác", category: "OTHER", amount: 30_000_000 },
      ],
      sentDate: "2026-10-15",
      validDays: 45,
    },
    contract: {
      contractNo: "HD-2026/VNL-007",
      signedDate: "",
      approvalStatus: "pending",
      approver: "Lê Quốc Bảo",
    },
    deployment: { projectName: "", manager: "", startDate: "", plannedEndDate: "" },
  },
];

export const INITIAL_WORKFLOWS: WorkflowProcess[] = [...BASE_WORKFLOWS, ...MORE_WORKFLOWS];
