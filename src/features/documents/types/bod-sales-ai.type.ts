export type BodSalesAiScope = "ALL" | "PROJECT" | "SAAS" | "QUOTATION" | "CASE_STUDY";

export type BodSalesDocumentType =
  "PROPOSAL" | "QUOTATION" | "CONTRACT" | "ACCEPTANCE" | "CASE_STUDY" | "PRODUCT_DECK";

export interface BodSalesSourceDoc {
  id: string;
  citationIndex: number;
  code: string;
  title: string;
  docType: BodSalesDocumentType;
  fileName: string;
  fileFormat: "PDF" | "PPTX" | "XLSX" | "DOCX";
  fileSize: string;
  linkedEntityType: "PROJECT" | "SAAS" | "GENERAL";
  linkedEntityName: string;
  updatedAt: string;
  ownerName: string;
  relevanceScore: number;
  summary: string;
  matchedExcerpt: string;
  highlights: readonly string[];
}

export interface BodSalesQuickStat {
  label: string;
  value: string;
  tone?: "primary" | "info" | "warning";
}

export interface BodSalesChatMessage {
  id: string;
  role: "user" | "assistant";
  createdAt: string;
  content: string;
  /** Các con số nổi bật (giá, thời gian go-live, quy mô thực tế) để Sales lướt 1 giây là nắm được. */
  quickStats?: readonly BodSalesQuickStat[];
  /** Các gạch đầu dòng ngắn gọn (tối đa 3–4 ý) để chuẩn bị trao đổi với khách. */
  keyPoints?: readonly string[];
  sources?: readonly BodSalesSourceDoc[];
  followUps?: readonly string[];
  scopeUsed?: BodSalesAiScope;
}

export interface BodSalesConversation {
  id: string;
  title: string;
  tag: string;
  updatedLabel: string;
  scope: BodSalesAiScope;
  messages: BodSalesChatMessage[];
}
