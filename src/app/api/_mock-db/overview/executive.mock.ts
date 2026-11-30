import type { ExecutiveExtraData } from "@/features/dashboard";

// Kiểu dữ liệu: `ExecutiveExtraData` (features/dashboard/types/executive.type.ts). Tầng app không được import sâu vào feature.

const MONTHS = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"];

/** MOCK 1.1 — số liệu mẫu theo ảnh thiết kế; BE chưa có (xem `_draft/1.1-executive.md`). */
export const EXECUTIVE_EXTRA_MOCK = {
  customers: { value: 56, deltaPercent: 16.7 },
  headcount: { value: 90, deltaPercent: 5.9 },
  pipelineBillion: { value: 18.5, deltaPercent: 37.2 },
  revenueStructure: [
    { key: "project", label: "Project Base", valueBillion: 6.1, percent: 48 },
    { key: "saas", label: "SaaS & MebiOS", valueBillion: 4.4, percent: 34 },
    { key: "service", label: "Dịch vụ & Khác", valueBillion: 1.3, percent: 10 },
    { key: "integration", label: "Tích hợp & Triển khai", valueBillion: 1.0, percent: 8 },
  ],
  funnel: {
    lead: 136,
    opty: 42,
    customer: 56,
    leadToOptyPercent: 30.9,
    optyToCustomerPercent: 57.1,
    pipelineValueBillion: 18.5,
  },
  cashflow: {
    labels: MONTHS,
    inflowBillion: [3.2, 2.8, 3.6, 3.0, 4.1, 3.5, 4.4, 3.8, 4.9, 4.2, 5.1, 4.6],
    outflowBillion: [2.4, 2.2, 2.9, 2.6, 3.1, 2.8, 3.3, 3.0, 3.6, 3.2, 3.7, 3.4],
    cumulativeNetBillion: [0.8, 1.4, 2.1, 2.5, 3.5, 4.2, 5.3, 6.1, 7.4, 8.4, 9.8, 11.0],
    receivedBillion: 10.5,
    spentBillion: 9.2,
    netBillion: 1.3,
    balanceBillion: 8.6,
    receivedDeltaPercent: 21.4,
    spentDeltaPercent: -8.7,
    netDeltaPercent: 42.3,
    balanceDeltaPercent: 15.6,
  },
  saasMrr: {
    labels: MONTHS,
    mrrBillion: [1.0, 1.3, 1.6, 1.9, 2.2, 2.6, 3.0, 3.4, 3.8, 4.2, 4.7, 5.2],
    momPercent: [5, 7, 9, 10, 12, 13, 14, 15, 16, 17, 18, 21],
    customers: 28,
    customersDelta: 7,
    mrrDeltaPercent: 12.1,
    arrDeltaPercent: 16.2,
  },
  hr: {
    total: 90,
    utilizationPercent: 82,
    newHires: 5,
    leavers: 2,
    totalDeltaPercent: 5.9,
    utilizationDeltaPoints: 6,
    newHiresDelta: 2,
    leaversDelta: -1,
    allocation: [
      { label: "Dự án (Project Base)", value: 40 },
      { label: "Sản phẩm SaaS", value: 16 },
      { label: "R&D / AI Engine", value: 13 },
      { label: "Kinh doanh & CS", value: 11 },
      { label: "Vận hành nội bộ", value: 10 },
    ],
  },
  growth: {
    labels: MONTHS,
    projects: [14, 16, 17, 19, 21, 23, 26, 28, 31, 34, 37, 40],
    saas: [10, 12, 15, 17, 20, 24, 27, 31, 35, 40, 44, 48],
    customers: [28, 30, 33, 36, 39, 43, 48, 52, 58, 63, 68, 72],
    yoyProjectsPercent: 33,
    yoySaasPercent: 14,
    yoyCustomersPercent: 17,
  },
  activities: [
    {
      id: "a1",
      kind: "project",
      title: "Dự án AIDC – Quản lý dữ liệu: đã nghiệm thu giai đoạn 2.",
      timeText: "Hôm nay, 16:20",
    },
    {
      id: "a2",
      kind: "contract",
      title: "Ký hợp đồng SaaS – Nasrin Corporation (2,4 tỷ).",
      timeText: "Hôm nay, 14:05",
    },
    {
      id: "a3",
      kind: "lead",
      title: "Tạo mới 6 Lead từ sự kiện “AI in Business”.",
      timeText: "Hôm nay, 11:30",
    },
    {
      id: "a4",
      kind: "hiring",
      title: "Tuyển dụng: 2 kỹ sư AI, 1 BA (đang phỏng vấn).",
      timeText: "Hôm qua, 17:45",
    },
    {
      id: "a5",
      kind: "release",
      title: "Phát hành MebiOS v2.2 – bổ sung AI Agent.",
      timeText: "Hôm qua, 10:20",
    },
  ],
  alerts: [
    {
      id: "w1",
      kind: "cost",
      title: "Dự án AIDC – Nguy cơ vượt chi phí 12% (dự kiến +0,6 tỷ).",
      level: "high",
    },
    {
      id: "w2",
      kind: "schedule",
      title: "Dự án DAT – Chậm tiến độ 10 ngày so với kế hoạch.",
      level: "medium",
    },
    {
      id: "w3",
      kind: "debt",
      title: "Công nợ quá hạn: 3,6 tỷ (2 khách hàng).",
      level: "medium",
    },
    {
      id: "w4",
      kind: "churn",
      title: "Tỷ lệ churn SaaS tăng lên 5,1% (↑ +1,6 đpt).",
      level: "medium",
    },
    {
      id: "w5",
      kind: "utilization",
      title: "Utilization nhóm Dev đạt 95% (có nguy cơ quá tải).",
      level: "low",
    },
  ],
} satisfies ExecutiveExtraData;
