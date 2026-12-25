/** Danh bạ công ty; tên đại diện pháp luật nằm riêng ở `representativeName`. */
export interface PartnerContact {
  id: number;
  partnerId: number;
  name: string;
  title: string | null;
  phone: string | null;
  email: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export type ProjectContact = Pick<PartnerContact, "id" | "name" | "title" | "phone" | "email">;

export interface PartnerContactPayload {
  name: string;
  title: string | null;
  phone: string | null;
  email: string | null;
  notes: string | null;
}

export type CompanyContactScope = "customer" | "partner";
