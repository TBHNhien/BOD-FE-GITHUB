import type { UserSalutation } from "@/shared/types/user-salutation";
export type AuditLogAction =
  "Create" | "Update" | "Delete" | "Login" | "LoginFailed" | "Logout" | (string & {});

export type AuditLogCategory = "all" | "auth" | "data" | (string & {});

export interface AuditLogModifiedField {
  fieldName: string;
  oldValue: string | null;
  newValue: string | null;
}

export interface AuditLogListItem {
  changeSetId: string;
  action: AuditLogAction;
  entityTable: string;
  entityId: string;
  createdAt: string;
  creatorId: string | number | null;
  creatorName: string | null;
  creatorSalutation?: UserSalutation | null;
  creatorEmail: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  modifiedFields: AuditLogModifiedField[];
}

export interface AuditLogListResult {
  items: AuditLogListItem[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface AuditLogListParams {
  search?: string;
  category?: string;
  actions?: string[];
  entityTables?: string[];
  entityId?: string;
  fieldName?: string;
  creatorId?: string;
  changeSetId?: string;
  ipAddress?: string;
  fromDate?: string;
  toDate?: string;
  sortDirection?: "asc" | "desc";
  page: number;
  pageSize: number;
}

export interface AuditLogFilterOptions {
  actions: string[];
  categories: string[];
  entityTables: string[];
}

export interface AuditLogChangeItem {
  action: AuditLogAction;
  entityTable: string;
  entityId: string;
  modifiedFields: AuditLogModifiedField[];
}

export interface AuditLogChangeSetDetail {
  changeSetId: string;
  createdAt: string;
  creatorId: string | number | null;
  creatorName: string | null;
  creatorSalutation?: UserSalutation | null;
  creatorEmail: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  changes: AuditLogChangeItem[];
}
