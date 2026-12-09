import type {
  BodSalesAiScope,
  BodSalesChatMessage,
  BodSalesConversation,
  BodSalesSourceDoc,
} from "../types/bod-sales-ai.type";

export const CRM_DOCS: readonly BodSalesSourceDoc[] = [
  {
    id: "doc-crm-deck",
    citationIndex: 1,
    code: "DECK-CRM-2026",
    title: "Slide MebiCRM & Tổng Đài Đa Kênh",
    docType: "PRODUCT_DECK",
    fileName: "MebiCRM_Omnichannel_SalesDeck_2026.pptx",
    fileFormat: "PPTX",
    fileSize: "6,4 MB",
    linkedEntityType: "SAAS",
    linkedEntityName: "MebiCRM & Call Center",
    updatedAt: "02/12/2026",
    ownerName: "Khối Sản Phẩm SaaS",
    relevanceScore: 98,
    summary:
      "Bộ slide thuyết trình chuẩn BOD Sales gồm kiến trúc tích hợp Zalo OA, Facebook, tổng đài VoIP và so sánh gói dịch vụ.",
    matchedExcerpt:
      "Tích hợp sẵn tổng đài IP/VoIP ghi âm cuộc gọi, chấm điểm ticket tự động và đồng bộ lịch sử mua hàng theo thời gian thực.",
    highlights: [
      "Hợp nhất 5 kênh: Hotline, Zalo OA, Facebook, Webchat, Email",
      "Go-live chuẩn 3–4 tuần (gói chuẩn) hoặc 8–10 tuần (tích hợp ERP)",
      "Kèm 4 slide so sánh ROI thực tế cho chuỗi bán lẻ",
    ],
  },
  {
    id: "doc-crm-case",
    citationIndex: 2,
    code: "CS-CRM-RETAIL-04",
    title: "Case Study Retail Loyalty & CRM — Tân Tiến",
    docType: "CASE_STUDY",
    fileName: "CaseStudy_Retail_Loyalty_CRM_TanTien.pdf",
    fileFormat: "PDF",
    fileSize: "3,1 MB",
    linkedEntityType: "PROJECT",
    linkedEntityName: "Retail Loyalty CDP 0L3",
    updatedAt: "24/11/2026",
    ownerName: "Phòng Triển Khai Dự Án",
    relevanceScore: 95,
    summary:
      "Hồ sơ triển khai thực tế tại chuỗi 65 điểm bán, tăng 28% tỷ lệ khách quay lại sau 6 tháng vận hành.",
    matchedExcerpt:
      "Quy mô 65 chi nhánh, 180 user Sales & CSKH, tích hợp POS hiện hữu trong 9 tuần, SLA xử lý đạt 94,2%.",
    highlights: [
      "Giá trị hợp đồng tham khảo: 1,5 tỷ VNĐ (5 giai đoạn nghiệm thu)",
      "Có sẵn biên bản nghiệm thu và thư xác nhận của khách hàng",
      "Ảnh chụp giao diện thực tế đã che dữ liệu nhạy cảm",
    ],
  },
  {
    id: "doc-crm-quote",
    citationIndex: 3,
    code: "BG-CRM-2026-V3",
    title: "Khung Báo Giá & Chiết Khấu MebiCRM",
    docType: "QUOTATION",
    fileName: "BangGia_MebiCRM_Standard_Enterprise_2026.xlsx",
    fileFormat: "XLSX",
    fileSize: "420 KB",
    linkedEntityType: "SAAS",
    linkedEntityName: "MebiCRM & Call Center",
    updatedAt: "05/12/2026",
    ownerName: "Ban Điều Hành (BOD)",
    relevanceScore: 92,
    summary:
      "Bảng giá thương mại 2026 cho cả mô hình thuê bao SaaS theo năm và triển khai tùy chỉnh Private Cloud.",
    matchedExcerpt:
      "Gói Pro (≤100 user): 18 triệu/tháng (trả năm giảm 15%). Phí triển khai & tích hợp POS: 65–120 triệu.",
    highlights: [
      "Sales tự duyệt chiết khấu đến 10%; trên 10% trình BOD",
      "Có sẵn mẫu tính man-month cho hạng mục tích hợp POS/ERP",
      "Điều khoản thanh toán chuẩn 3 đợt: 40% – 40% – 20%",
    ],
  },
  {
    id: "doc-crm-sow",
    citationIndex: 4,
    code: "SOW-CRM-STD-02",
    title: "Mẫu Hợp Đồng & Phạm Vi SoW Dự Án CRM",
    docType: "CONTRACT",
    fileName: "Mau_SoW_HopDong_CRM_Mebisoft_2026.docx",
    fileFormat: "DOCX",
    fileSize: "890 KB",
    linkedEntityType: "PROJECT",
    linkedEntityName: "Chuẩn pháp lý dự án CRM",
    updatedAt: "18/11/2026",
    ownerName: "Pháp Chế & Kế Toán",
    relevanceScore: 87,
    summary:
      "Bộ khung SoW chuẩn hóa hạng mục bàn giao, tiêu chí nghiệm thu UAT và SLA bảo hành 12 tháng.",
    matchedExcerpt:
      "Tiêu chí nghiệm thu gồm tài liệu thiết kế kỹ thuật, biên bản UAT đạt ≥ 98% test case và hoàn tất đào tạo.",
    highlights: [
      "Đã được Pháp chế duyệt, dùng ngay cho khách doanh nghiệp",
      "Tách rõ hạng mục chuẩn và phát sinh tính theo man-day",
    ],
  },
];

export const HRM_DOCS: readonly BodSalesSourceDoc[] = [
  {
    id: "doc-hrm-quote",
    citationIndex: 1,
    code: "BG-HRM-2026-V2",
    title: "Bảng Giá MebiHRM & Combo SME",
    docType: "QUOTATION",
    fileName: "BangGia_MebiHRM_ComboSME_2026.xlsx",
    fileFormat: "XLSX",
    fileSize: "380 KB",
    linkedEntityType: "SAAS",
    linkedEntityName: "MebiHRM & KPI",
    updatedAt: "06/12/2026",
    ownerName: "Khối Sản Phẩm SaaS",
    relevanceScore: 97,
    summary:
      "Đơn giá theo quy mô nhân sự (50–500+) kèm ưu đãi giảm 20% khi khách mua Combo HRM + CRM.",
    matchedExcerpt:
      "Bậc 101–200 nhân sự: 14,5 triệu/tháng (chấm công FaceID/GPS, tính lương tự động, đánh giá KPI).",
    highlights: [
      "Combo SME (HRM + CRM) giảm ngay 20% so với mua lẻ",
      "Miễn phí import dữ liệu nhân sự cho hợp đồng ≥ 12 tháng",
    ],
  },
  {
    id: "doc-hrm-deck",
    citationIndex: 2,
    code: "DECK-HRM-2026",
    title: "Slide Giới Thiệu MebiHRM & KPI",
    docType: "PRODUCT_DECK",
    fileName: "MebiHRM_Product_Overview_2026.pptx",
    fileFormat: "PPTX",
    fileSize: "5,2 MB",
    linkedEntityType: "SAAS",
    linkedEntityName: "MebiHRM & KPI",
    updatedAt: "29/11/2026",
    ownerName: "Khối Sản Phẩm SaaS",
    relevanceScore: 93,
    summary:
      "Slide demo tính năng chấm công đa ca kíp, tính lương động, duyệt phép và báo cáo biến động nhân sự.",
    matchedExcerpt:
      "Hỗ trợ đa ca kíp sản xuất, kết nối máy chấm công Hikvision/Ronald Jack và xuất tờ khai BHXH chuẩn.",
    highlights: [
      "Kèm kịch bản demo trực tiếp trong 20 phút",
      "Hỗ trợ ứng dụng di động chấm công & duyệt đơn từ",
    ],
  },
];

export const DX_DOCS: readonly BodSalesSourceDoc[] = [
  {
    id: "doc-dx-profile",
    citationIndex: 1,
    code: "HSNL-CDS-2026",
    title: "Hồ Sơ Năng Lực Chuyển Đổi Số 2026",
    docType: "PROPOSAL",
    fileName: "HoSoNangLuc_ChuyenDoiSo_Mebisoft_2026.pdf",
    fileFormat: "PDF",
    fileSize: "11,8 MB",
    linkedEntityType: "PROJECT",
    linkedEntityName: "Chuyển Đổi Số Nhà Nước",
    updatedAt: "01/12/2026",
    ownerName: "Khối Chuyển Đổi Số",
    relevanceScore: 99,
    summary:
      "Năng lực pháp lý, ISO 27001, đội ngũ chuyên gia và danh mục dự án chuyển đổi số đã triển khai tại Cà Mau, Đồng Tháp, Bắc Ninh.",
    matchedExcerpt:
      "Hệ sinh thái CSDL dùng chung, bản đồ số nông nghiệp và cổng điều hành IOC đạt chuẩn ATTT cấp độ 3.",
    highlights: [
      "Gồm 6 dự án cấp Sở/Tỉnh đã nghiệm thu giai đoạn 2024–2026",
      "Đầy đủ ISO 27001, hồ sơ nhân sự chủ chốt và kiến trúc mẫu",
    ],
  },
  {
    id: "doc-dx-acceptance",
    citationIndex: 2,
    code: "BBNT-CDS-DT-01",
    title: "Bộ Biên Bản Nghiệm Thu Cấp Tỉnh",
    docType: "ACCEPTANCE",
    fileName: "BBNT_ChuyenDoiSo_DongThap_CaMau_Redacted.pdf",
    fileFormat: "PDF",
    fileSize: "4,6 MB",
    linkedEntityType: "PROJECT",
    linkedEntityName: "Đồng Tháp & Cà Mau",
    updatedAt: "20/11/2026",
    ownerName: "Pháp Chế & Kế Toán",
    relevanceScore: 94,
    summary:
      "Biên bản nghiệm thu đã biên tập sẵn để kẹp trực tiếp vào hồ sơ dự thầu chứng minh năng lực.",
    matchedExcerpt:
      "Hoàn thành 100% hạng mục cổng dữ liệu liên thông và tập huấn vận hành cho 120 cán bộ địa phương.",
    highlights: [
      "Tổng giá trị hợp đồng chứng minh năng lực: 3,4 tỷ VNĐ",
      "Xác nhận hoàn thành đúng tiến độ, đạt chuẩn bảo mật",
    ],
  },
];

export const INITIAL_CONVERSATIONS: readonly BodSalesConversation[] = [
  {
    id: "conv-crm-retail",
    title: "Tài liệu dự án CRM cho khách bán lẻ",
    tag: "CRM",
    updatedLabel: "Vừa xong",
    scope: "ALL",
    messages: [
      {
        id: "msg-crm-1",
        role: "user",
        createdAt: "10:42",
        content:
          "Cho tôi bộ tài liệu dự án CRM & tổng đài cho chuỗi bán lẻ 60 cửa hàng kèm khung báo giá.",
        scopeUsed: "ALL",
      },
      {
        id: "msg-crm-2",
        role: "assistant",
        createdAt: "10:42",
        content:
          "Đã tìm thấy **4 tài liệu phù hợp nhất** cho buổi pitching CRM ngành bán lẻ. Bấm vào từng tệp bên dưới để xem chi tiết hoặc tải gửi khách:",
        quickStats: [
          { label: "Gói SaaS Pro (≤100 user)", value: "18 triệu/tháng", tone: "primary" },
          { label: "Case study sát nhất", value: "65 điểm bán · +28% quay lại", tone: "info" },
          { label: "Thời gian Go-live", value: "3–9 tuần", tone: "warning" },
        ],
        keyPoints: [
          "Dùng **Slide MebiCRM** để demo luồng hợp nhất Hotline, Zalo OA, Facebook và POS.",
          "Kẹp **Case study Tân Tiến** (quy mô 65 chi nhánh, SLA 94,2%) để tạo niềm tin ngay buổi đầu.",
          "Thanh toán năm giảm **15%**; phí tích hợp POS/ERP dự kiến **65–120 triệu**.",
        ],
        sources: CRM_DOCS,
        followUps: [
          "Soạn email gửi khách kèm slide & case study",
          "Ước tính báo giá 80 user trả theo năm",
          "So sánh gói SaaS và dự án tùy chỉnh",
        ],
        scopeUsed: "ALL",
      },
    ],
  },
  {
    id: "conv-hrm-quote",
    title: "Báo giá MebiHRM 150 nhân sự",
    tag: "SaaS",
    updatedLabel: "Hôm qua",
    scope: "QUOTATION",
    messages: [
      {
        id: "msg-hrm-1",
        role: "user",
        createdAt: "16:15",
        content: "Khách 150 nhân sự hỏi giá MebiHRM và ưu đãi mua kèm Combo CRM.",
        scopeUsed: "QUOTATION",
      },
      {
        id: "msg-hrm-2",
        role: "assistant",
        createdAt: "16:15",
        content:
          "Quy mô **150 nhân sự** thuộc bậc **101–200 nhân sự** trong bảng giá 2026. Dưới đây là mức giá niêm yết và 2 tài liệu gửi kèm:",
        quickStats: [
          { label: "MebiHRM (101–200 NS)", value: "14,5 triệu/tháng", tone: "primary" },
          { label: "Ưu đãi Combo HRM + CRM", value: "Giảm 20%", tone: "info" },
          { label: "Triển khai chuẩn", value: "2–4 tuần", tone: "warning" },
        ],
        keyPoints: [
          "Đã gồm chấm công FaceID/GPS, tính lương tự động, đánh giá KPI và app nhân viên.",
          "Hợp đồng từ 12 tháng được miễn phí nhập liệu danh sách nhân sự ban đầu.",
        ],
        sources: HRM_DOCS,
        followUps: [
          "Tạo bản nháp báo giá Combo 12 tháng",
          "Gửi lộ trình triển khai 4 tuần cho khách sản xuất",
        ],
        scopeUsed: "QUOTATION",
      },
    ],
  },
  {
    id: "conv-dx-bidding",
    title: "Hồ sơ năng lực Chuyển đổi số tỉnh",
    tag: "CĐS",
    updatedLabel: "07/12",
    scope: "CASE_STUDY",
    messages: [
      {
        id: "msg-dx-1",
        role: "user",
        createdAt: "09:20",
        content: "Gom giúp hồ sơ năng lực và biên bản nghiệm thu các dự án Chuyển đổi số cấp tỉnh.",
        scopeUsed: "CASE_STUDY",
      },
      {
        id: "msg-dx-2",
        role: "assistant",
        createdAt: "09:20",
        content:
          "Đã tổng hợp **2 bộ hồ sơ chuẩn dự thầu** mới nhất cho mảng Chuyển đổi số Nhà nước:",
        quickStats: [
          { label: "Dự án tương tự (24–26)", value: "6 dự án", tone: "primary" },
          { label: "Giá trị BBNT sẵn có", value: "3,4 tỷ VNĐ", tone: "info" },
          { label: "Chuẩn bảo mật", value: "ISO 27001 · ATTT Cấp 3", tone: "warning" },
        ],
        keyPoints: [
          "Hồ sơ năng lực 2026 đã cập nhật đủ dự án tại Đồng Tháp, Cà Mau và Bắc Ninh.",
          "Biên bản nghiệm thu đã che thông tin nhạy cảm, sẵn sàng kẹp vào hồ sơ đề xuất.",
        ],
        sources: DX_DOCS,
        followUps: [
          "Tóm tắt 5 điểm mạnh để đưa vào thuyết minh kỹ thuật",
          "Đề xuất tiến độ 4 giai đoạn cho dự án cấp Sở",
        ],
        scopeUsed: "CASE_STUDY",
      },
    ],
  },
];

export const STARTER_PROMPTS: readonly {
  id: string;
  title: string;
  subtitle: string;
  prompt: string;
  scope: BodSalesAiScope;
  accent: "emerald" | "blue" | "coral" | "amber";
}[] = [
  {
    id: "crm",
    title: "Tài liệu dự án CRM",
    subtitle: "Slide · Case study · Bảng giá · SoW",
    prompt:
      "Cho tôi bộ tài liệu dự án CRM & tổng đài cho chuỗi bán lẻ 60 cửa hàng kèm khung báo giá.",
    scope: "ALL",
    accent: "emerald",
  },
  {
    id: "hrm",
    title: "Báo giá MebiHRM & Combo",
    subtitle: "Đơn giá theo quy mô · Chiết khấu 20%",
    prompt: "Khách 150 nhân sự hỏi giá MebiHRM và ưu đãi mua kèm Combo CRM.",
    scope: "QUOTATION",
    accent: "blue",
  },
  {
    id: "dx",
    title: "Hồ sơ Chuyển đổi số",
    subtitle: "Hồ sơ năng lực 2026 · BBNT cấp tỉnh",
    prompt: "Gom giúp hồ sơ năng lực và biên bản nghiệm thu các dự án Chuyển đổi số cấp tỉnh.",
    scope: "CASE_STUDY",
    accent: "coral",
  },
  {
    id: "email",
    title: "Soạn email gửi khách",
    subtitle: "Tóm tắt buổi gặp kèm file đính kèm",
    prompt:
      "Soạn email chuyên nghiệp gửi khách sau buổi demo CRM, đính kèm slide và case study tương tự.",
    scope: "PROJECT",
    accent: "amber",
  },
];

const ALL_DOCS: readonly BodSalesSourceDoc[] = [...CRM_DOCS, ...HRM_DOCS, ...DX_DOCS];

const matchesScope = (doc: BodSalesSourceDoc, scope: BodSalesAiScope): boolean => {
  switch (scope) {
    case "ALL":
      return true;
    case "PROJECT":
      return doc.linkedEntityType === "PROJECT";
    case "SAAS":
      return doc.linkedEntityType === "SAAS";
    case "QUOTATION":
      return doc.docType === "QUOTATION";
    case "CASE_STUDY":
      return (
        doc.docType === "CASE_STUDY" || doc.docType === "PROPOSAL" || doc.docType === "ACCEPTANCE"
      );
  }
};

const pickSourcesByScope = (
  primary: readonly BodSalesSourceDoc[],
  scope: BodSalesAiScope,
): readonly BodSalesSourceDoc[] => {
  if (scope === "ALL") return primary;
  const fromPrimary = primary.filter((d) => matchesScope(d, scope));
  if (fromPrimary.length > 0) return fromPrimary;
  return ALL_DOCS.filter((d) => matchesScope(d, scope));
};

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .toLowerCase();

export const generateMockBodSalesReply = (
  prompt: string,
  scope: BodSalesAiScope,
  id: string,
): BodSalesChatMessage => {
  const q = normalize(prompt);
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

  if (q.includes("email") || q.includes("thu gui") || q.includes("soan")) {
    const sources = pickSourcesByScope(CRM_DOCS.slice(0, 3), scope);
    return {
      id,
      role: "assistant",
      createdAt: time,
      scopeUsed: scope,
      content: `Đã soạn xong bản nháp email gửi khách kèm **${sources.length} tệp đính kèm đề xuất**. Bấm **Sao chép** ở góc trên để gửi ngay:`,
      quickStats: [
        { label: "Tiêu đề đề xuất", value: "[Mebisoft] Giải pháp MebiCRM", tone: "primary" },
        { label: "Tài liệu đính kèm", value: `${sources.length} tệp chuẩn BOD`, tone: "info" },
      ],
      keyPoints: [
        "Cảm ơn khách đã trao đổi về nhu cầu hợp nhất tổng đài & chăm sóc khách hàng đa kênh.",
        "Đính kèm **Slide MebiCRM** và **Case study 65 điểm bán** (tăng 28% khách quay lại).",
        "Hẹn gửi báo giá chi tiết trong 24h ngay khi khách chốt số user và phần mềm POS đang dùng.",
      ],
      sources,
      followUps: [
        "Rút gọn thành tin nhắn ngắn gửi Zalo",
        "Chèn thêm khung giá gói Pro 18 triệu/tháng",
      ],
    };
  }

  if (
    q.includes("chuyen doi so") ||
    q.includes("cds") ||
    q.includes("tinh") ||
    q.includes("thau")
  ) {
    const sources = pickSourcesByScope(DX_DOCS, scope);
    return {
      id,
      role: "assistant",
      createdAt: time,
      scopeUsed: scope,
      content: `Đã chọn lọc **${sources.length} tài liệu phù hợp** cho mảng Chuyển đổi số Nhà nước:`,
      quickStats: [
        { label: "Dự án đã nghiệm thu", value: "6 dự án cấp tỉnh", tone: "primary" },
        { label: "Tổng giá trị BBNT", value: "3,4 tỷ VNĐ", tone: "info" },
        { label: "Chứng chỉ", value: "ISO 27001 · Cấp độ 3", tone: "warning" },
      ],
      keyPoints: [
        "Hồ sơ năng lực 2026 đã cập nhật đủ dự án Đồng Tháp, Cà Mau, Bắc Ninh.",
        "Bộ BBNT đã ẩn dữ liệu nhạy cảm, kẹp trực tiếp vào hồ sơ đề xuất.",
      ],
      sources,
      followUps: [
        "Tóm tắt 5 điểm mạnh cho phần thuyết minh kỹ thuật",
        "Đề xuất khung tiến độ 4 giai đoạn",
      ],
    };
  }

  if (q.includes("hrm") || q.includes("nhan su") || q.includes("luong") || q.includes("combo")) {
    const sources = pickSourcesByScope(HRM_DOCS, scope);
    return {
      id,
      role: "assistant",
      createdAt: time,
      scopeUsed: scope,
      content: `Dưới đây là khung giá **MebiHRM 2026** và **${sources.length} tài liệu** khớp phạm vi đã chọn:`,
      quickStats: [
        { label: "Bậc 101–200 nhân sự", value: "14,5 triệu/tháng", tone: "primary" },
        { label: "Combo HRM + CRM", value: "Giảm 20%", tone: "info" },
        { label: "Triển khai chuẩn", value: "2–4 tuần", tone: "warning" },
      ],
      keyPoints: [
        "Trọn bộ chấm công FaceID/GPS, tính lương động, KPI và cổng nhân viên mobile.",
        "Hợp đồng ≥ 12 tháng miễn phí nhập liệu danh sách nhân sự ban đầu.",
      ],
      sources,
      followUps: ["So sánh chi phí mua lẻ và Combo SME", "Soạn email báo giá gửi phòng Nhân sự"],
    };
  }

  const sources = pickSourcesByScope(CRM_DOCS, scope);
  return {
    id,
    role: "assistant",
    createdAt: time,
    scopeUsed: scope,
    content: `Đã tổng hợp **${sources.length} tài liệu liên quan nhất** trong phạm vi đang chọn:`,
    quickStats: [
      { label: "Gói SaaS Pro", value: "18 triệu/tháng", tone: "primary" },
      { label: "Case study thực tế", value: "1,5 tỷ · 65 chi nhánh", tone: "info" },
      { label: "Chiết khấu trả năm", value: "Giảm 15%", tone: "warning" },
    ],
    keyPoints: [
      "Trình bày **Slide MebiCRM** để làm rõ khả năng hợp nhất 5 kênh chăm sóc khách hàng.",
      "Gửi kèm **Case study Tân Tiến** và **Khung báo giá 2026** ngay sau buổi demo.",
      "Sử dụng **Mẫu SoW chuẩn** đã duyệt pháp chế khi khách yêu cầu tích hợp POS/ERP.",
    ],
    sources,
    followUps: [
      "Soạn email gửi khách kèm tài liệu này",
      "Ước tính báo giá 80 user trả theo năm",
      "Tìm hồ sơ năng lực Chuyển đổi số",
    ],
  };
};
