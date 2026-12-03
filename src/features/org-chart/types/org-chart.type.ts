/** Node cây sơ đồ tổ chức — `GET /api/v1/org-chart`. */
export interface OrgChartNode {
  id: number;
  code: string;
  name: string;
  nameEn: string | null;
  level: number;
  parentId: number | null;
  headcount: number;
  subtreeHeadcount: number;
  displayOrder: number;
  isActive: boolean;
  children: OrgChartNode[];
}

export interface OrgUnitItem {
  id: number;
  code: string;
  name: string;
  nameEn: string | null;
  parentId: number | null;
  parentCode: string | null;
  parentName: string | null;
  headcount: number;
  displayOrder: number;
  isActive: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface OrgChartTreeParams {
  includeInactive?: boolean;
}

export interface OrgUnitListParams {
  q?: string;
  isActive?: boolean;
}

export interface CreateOrgUnitPayload {
  code?: string | null;
  name: string;
  nameEn?: string | null;
  parentId?: number | null;
  headcount: number;
  displayOrder: number;
  isActive?: boolean;
}

export interface UpdateOrgUnitPayload {
  name: string;
  nameEn?: string | null;
  parentId?: number | null;
  headcount: number;
  displayOrder: number;
  isActive: boolean;
}

export interface UpdateOrgUnitHeadcountPayload {
  headcount: number;
}

export interface CreateOrgUnitResult {
  id: number;
  code: string;
}
