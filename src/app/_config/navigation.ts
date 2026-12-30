import { MENU_POLICY_KEYS, menuPolicies, type PolicyCode } from "@/shared/config/policies";
import { PATHS } from "@/shared/config/paths";
import {
  canOpenSettingsTab,
  SETTINGS_GROUPS,
  type SettingsGroupLabelKey,
  type SettingsTab,
} from "@/shared/config/settings-groups";

export type NavLabelKey =
  | SettingsGroupLabelKey
  | "companyExpenses"
  | "financeAccounting"
  | "overview"
  | "projects"
  | "projectBase"
  | "products"
  | "saas"
  | "govDigitalTransform"
  | "documents"
  | "documentsAi"
  | "crm"
  | "industries"
  | "settings"
  | "roles"
  | "users"
  | "ai"
  | "digitalTransformRevenue"
  | "audits"
  | "overviewExecutive"
  | "overviewHr"
  | "overviewGeneral"
  | "overviewAop"
  | "subOverview"
  | "subDetail"
  | "crmOverview"
  | "crmLeads"
  | "crmClosedWon"
  | "crmOpportunities"
  | "crmCustomers"
  | "crmPartners";

export interface NavigationItem {
  key: string;
  href: string;
  labelKey: NavLabelKey;
  iconName:
    | "landmark"
    | "chart"
    | "folder"
    | "box"
    | "layers"
    | "building"
    | "file"
    | "shield"
    | "users"
    | "bot"
    | "handshake"
    | "scroll"
    | "settings";
  /** Bỏ trống → hiện khi có ít nhất một menu con hiện (Cấu Hình Hệ Thống). */
  policies?: PolicyCode[];
  /** Prefix path kích hoạt menu (VD settings gồm `/roles`, `/users`, `/industries`, `/audits`). */
  matchPrefixes?: readonly string[];
  /** Chỉ active khi pathname khớp chính xác `href` (VD `/crm` Tổng Quan, không ăn vào `/crm/leads` đã chuyển sang Cấu Hình Hệ Thống). */
  exactMatch?: boolean;
  hidden?: boolean;
  /** Màn con — hiện dưới viên thuốc khi menu cha đang active. */
  children?: readonly NavigationChild[];
}

export interface NavigationChild {
  key: string;
  href: string;
  labelKey: NavLabelKey;
  /** Quyền bắt buộc để hiện menu con đơn. */
  policy?: PolicyCode;
  /** Active cả khi đang ở trang con/chi tiết (`${href}/...`). */
  matchPrefix?: boolean;
  /** Danh sách prefix kích hoạt menu con (VD `/project-base/[id]`, `/saas/[id]`). */
  matchPrefixes?: readonly string[];
  /** Các đường dẫn loại trừ khỏi `matchPrefixes` (VD trang Tổng quan của cùng phân hệ). */
  excludeExact?: readonly string[];
  /** Menu con gom nhiều màn: hiện khi có quyền xem ≥1 màn, link tới màn đầu có quyền. */
  tabs?: readonly SettingsTab[];
}

/**
 * Menu hiện khi người dùng **mở được trang đích**: luôn kèm đúng quyền mà `<PolicyGuard>` của route
 * đó yêu cầu (VD `/projects` cần `Project.ReadAll`). Mã `Menu.*` chỉ giữ để tương thích nếu BE cấp
 * thêm sau này — hiện BE không cấp `Menu.*`, nên không được gate menu **chỉ** bằng `Menu.*`.
 */
const visibleWhen = (menu: PolicyCode[], routePolicy: PolicyCode): PolicyCode[] => [
  ...menu,
  routePolicy,
];

export const APP_NAVIGATION: NavigationItem[] = [
  {
    // 1. Tài Chính - Kế Toán: Điều Hành | Nhân Sự | Kinh Doanh
    key: "overview",
    href: PATHS.HOME,
    labelKey: "financeAccounting",
    iconName: "landmark",
    policies: ["Dashboard.ExecutiveRead", "Aop.ReportRead"],
    matchPrefixes: [PATHS.HOME, "/overview"],
    children: [
      {
        key: "executive",
        href: PATHS.OVERVIEW.EXECUTIVE,
        labelKey: "overviewExecutive",
        policy: "Dashboard.ExecutiveRead",
      },
      {
        key: "hr",
        href: PATHS.OVERVIEW.HR,
        labelKey: "overviewHr",
        policy: "Dashboard.ExecutiveRead",
      },
      {
        key: "general",
        href: PATHS.OVERVIEW.GENERAL,
        labelKey: "overviewGeneral",
        policy: "Dashboard.ExecutiveRead",
      },
      {
        key: "aop",
        href: PATHS.OVERVIEW.AOP,
        labelKey: "overviewAop",
        policy: "Aop.ReportRead",
      },
    ],
  },
  {
    // 2. Dự Án: Tổng Quan | Chi Tiết
    key: "projectBase",
    href: PATHS.PROJECT_BASE.PORTFOLIO,
    labelKey: "projectBase",
    iconName: "folder",
    policies: [...menuPolicies(MENU_POLICY_KEYS.PROJECT), "Project.ReadAll", "Project.Read"],
    matchPrefixes: [PATHS.PROJECT_BASE.ROOT],
    children: [
      {
        key: "projectOverview",
        href: PATHS.PROJECT_BASE.PORTFOLIO,
        labelKey: "subOverview",
        policy: "Project.ReadAll",
      },
      {
        key: "projectDetail",
        href: PATHS.PROJECT_BASE.DEFAULT_DETAIL,
        labelKey: "subDetail",
        policy: "Project.Read",
        matchPrefixes: [PATHS.PROJECT_BASE.ROOT],
        excludeExact: [PATHS.PROJECT_BASE.ROOT, PATHS.PROJECT_BASE.PORTFOLIO],
      },
    ],
  },
  {
    // 3. SaaS: Tổng Quan | Chi Tiết
    key: "saas",
    href: PATHS.SAAS.ROOT,
    labelKey: "saas",
    iconName: "layers",
    policies: [...menuPolicies(MENU_POLICY_KEYS.PRODUCT), "Product.ReadAll", "Product.Read"],
    matchPrefixes: [PATHS.SAAS.ROOT],
    children: [
      {
        key: "saasOverview",
        href: PATHS.SAAS.ROOT,
        labelKey: "subOverview",
        policy: "Product.ReadAll",
      },
      {
        key: "saasDetail",
        href: PATHS.SAAS.DEFAULT_DETAIL,
        labelKey: "subDetail",
        policy: "Product.Read",
        matchPrefixes: [PATHS.SAAS.ROOT],
        excludeExact: [PATHS.SAAS.ROOT],
      },
    ],
  },
  {
    // 4. Chuyển Đổi Số Nhà Nước: Tổng Quan | Chi Tiết
    key: "govDx",
    href: PATHS.GOV_DX.ROOT,
    labelKey: "govDigitalTransform",
    iconName: "building",
    // Cùng quyền với phân hệ Dự án (FE_STATE_DIGITAL_TRANSFORMATION_API_CONTRACT): không còn policy riêng.
    policies: ["Project.ReadAll", "Project.Read"],
    matchPrefixes: [PATHS.GOV_DX.ROOT],
    children: [
      {
        key: "govDxOverview",
        href: PATHS.GOV_DX.ROOT,
        labelKey: "subOverview",
        policy: "Project.ReadAll",
      },
      {
        key: "govDxDetail",
        href: PATHS.GOV_DX.DEFAULT_DETAIL,
        labelKey: "subDetail",
        policy: "Project.Read",
        matchPrefixes: [PATHS.GOV_DX.ROOT],
        excludeExact: [PATHS.GOV_DX.ROOT],
      },
    ],
  },
  {
    // 5. BOD Sales (Tài Liệu): Tổng Quan | Tương Tác AI
    key: "documents",
    href: PATHS.DOCUMENTS.ROOT,
    labelKey: "documents",
    iconName: "file",
    policies: ["Document.ReadAll", "Ai.Chat"],
    matchPrefixes: [PATHS.DOCUMENTS.ROOT],
    children: [
      {
        key: "documentsOverview",
        href: PATHS.DOCUMENTS.ROOT,
        labelKey: "subOverview",
        policy: "Document.ReadAll",
      },
      {
        key: "documentsAi",
        href: PATHS.DOCUMENTS.AI,
        labelKey: "documentsAi",
        policy: "Ai.Chat",
        matchPrefix: true,
      },
    ],
  },
  {
    // 6. Tổng quan + Lead | Opty | Won chỉ xem; nhập liệu tại Cấu Hình Hệ Thống.
    key: "crm",
    href: PATHS.CRM.ROOT,
    labelKey: "crm",
    iconName: "handshake",
    policies: [
      ...menuPolicies(MENU_POLICY_KEYS.PARTNER),
      "CrmAnalytics.FunnelRead",
      "CrmLead.ReadAll",
      "CrmOpportunity.ReadAll",
    ],
    children: [
      {
        key: "crmOverview",
        href: PATHS.CRM.ROOT,
        labelKey: "crmOverview",
        policy: "CrmAnalytics.FunnelRead",
      },
      {
        key: "crmLeads",
        href: PATHS.CRM.LEADS,
        labelKey: "crmLeads",
        policy: "CrmLead.ReadAll",
        matchPrefix: true,
      },
      {
        key: "crmOpportunities",
        href: PATHS.CRM.OPPORTUNITIES,
        labelKey: "crmOpportunities",
        policy: "CrmOpportunity.ReadAll",
        matchPrefix: true,
      },
      {
        key: "crmClosedWon",
        href: PATHS.CRM.CLOSED_WON,
        labelKey: "crmClosedWon",
        policy: "CrmOpportunity.ReadAll",
        matchPrefix: true,
      },
    ],
  },
  {
    key: "ai",
    href: PATHS.AI.ROOT,
    labelKey: "ai",
    iconName: "bot",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.AI_AGENT), "AiAgent.ReadAll"),
    hidden: true,
  },
  {
    // 7. Cấu Hình Hệ Thống (chỉ để nhập liệu, đặt cuối sidebar)
    key: "settings",
    href: PATHS.ROLES.ROOT,
    labelKey: "settings",
    iconName: "settings",
    matchPrefixes: SETTINGS_GROUPS.flatMap((group) => group.tabs.map((tab) => tab.href)),
    children: SETTINGS_GROUPS.map((group) => ({
      key: group.key,
      href: group.tabs[0].href,
      labelKey: group.labelKey,
      tabs: group.tabs,
    })),
  },
];

const firstAllowedTab = (tabs: readonly SettingsTab[], can: (policy: PolicyCode) => boolean) =>
  tabs.find((tab) => canOpenSettingsTab(tab, can));

/** Href thực tế khi click menu cha — tự chọn màn con đầu tiên mà tài khoản có quyền xem. */
export const resolveNavHref = (
  item: NavigationItem,
  can: (policy: PolicyCode) => boolean,
): string => {
  if (item.key === "overview") {
    return can("Dashboard.ExecutiveRead") ? item.href : PATHS.OVERVIEW.AOP;
  }
  if (item.key === "projectBase") {
    if (can("Project.ReadAll")) return PATHS.PROJECT_BASE.PORTFOLIO;
    if (can("Project.Read")) return PATHS.PROJECT_BASE.DEFAULT_DETAIL;
    return item.href;
  }
  if (item.key === "saas") {
    if (can("Product.ReadAll")) return PATHS.SAAS.ROOT;
    if (can("Product.Read")) return PATHS.SAAS.DEFAULT_DETAIL;
    return item.href;
  }
  if (item.key === "documents") {
    return can("Document.ReadAll") ? item.href : PATHS.DOCUMENTS.AI;
  }
  if (item.key === "crm") {
    if (can("CrmAnalytics.FunnelRead")) return PATHS.CRM.ROOT;
    return item.children?.find((child) => isNavChildVisible(child, can))?.href ?? item.href;
  }
  if (item.key !== "settings") return item.href;
  const tab = firstAllowedTab(
    (item.children ?? []).flatMap((child) => child.tabs ?? []),
    can,
  );
  return tab?.href ?? item.href;
};

/** Màn mở đầu tiên: Điều Hành nếu có quyền, không thì màn đầu tiên trên menu mà tài khoản xem được. */
export const resolveHomeHref = (can: (policy: PolicyCode) => boolean): string => {
  if (can("Dashboard.ExecutiveRead")) return PATHS.HOME;
  const first = APP_NAVIGATION.find((item) => isNavItemVisible(item, can));
  return first ? resolveNavHref(first, can) : PATHS.HOME;
};

/** Menu con chỉ hiện khi có quyền (menu con không khai báo `tabs`/`policy` → luôn hiện). */
export const isNavChildVisible = (
  child: NavigationChild,
  can: (policy: PolicyCode) => boolean,
): boolean => {
  if (child.tabs) return child.tabs.some((tab) => canOpenSettingsTab(tab, can));
  if (child.policy) return can(child.policy);
  return true;
};

export const isNavItemVisible = (
  item: NavigationItem,
  can: (policy: PolicyCode) => boolean,
): boolean => {
  if (item.hidden) return false;
  if (item.policies) return item.policies.some(can);
  return (item.children ?? []).some((child) => isNavChildVisible(child, can));
};

export const resolveNavChildHref = (
  child: NavigationChild,
  can: (policy: PolicyCode) => boolean,
): string => (child.tabs ? (firstAllowedTab(child.tabs, can)?.href ?? child.href) : child.href);

export const isNavChildActive = (child: NavigationChild, pathname: string): boolean => {
  if (child.tabs) {
    return child.tabs.some((tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`));
  }
  if (child.matchPrefixes) {
    if (child.excludeExact?.includes(pathname)) return false;
    return child.matchPrefixes.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    );
  }
  if (child.matchPrefix) {
    return pathname === child.href || pathname.startsWith(`${child.href}/`);
  }
  return pathname === child.href;
};

export const isNavItemActive = (item: NavigationItem, pathname: string): boolean => {
  if (item.exactMatch) return pathname === item.href;
  if (item.key === "crm") {
    return (
      pathname === item.href ||
      (item.children ?? []).some((child) => isNavChildActive(child, pathname))
    );
  }
  const prefixes = item.matchPrefixes ?? [item.href];
  return prefixes.some((prefix) => {
    if (prefix === PATHS.HOME) return pathname === PATHS.HOME;
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });
};
