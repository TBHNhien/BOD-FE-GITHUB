export type FaqCategory =
  | "Shipping"
  | "Returns"
  | "Product"
  | "Payment"
  | "Collaborator"
  | "Other";

export interface FaqList{
  totalPage: number;
  pageSize: number;
  page: number;
  nextPage: number | null;
  previousPage: number | null;
  total: number;
  items: Faq[];
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
  faqsCategory: FaqCategory;
  priority: number;
  isActive: boolean;
  createdTime: string;
}

export interface FaqParams {
  Keyword?: string;
  IsActive?: boolean;
  FaqsCategory?: string;
  Page?: number;
  PageSize?: number;
}
export const categoryMap: Record<string, string> = {
  Shipping: "Giao hàng",
  Returns: "Đổi trả",
  Product: "Sản phẩm",
  Payment: "Thanh toán",
  Collaborator: "Cộng tác viên",
  Other: "Câu hỏi khác",
};

