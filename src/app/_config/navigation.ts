import { MENU_POLICY_KEYS, menuPolicies, type PolicyCode } from "@/shared/config/policies";
import { PATHS } from "@/shared/config/paths";

export type NavLabelKey =
  | "overview"
  | "projects"
  | "projectBase"
  | "products"
  | "saas"
  | "crm"
  | "industries"
  | "settings"
  | "roles"
  | "users"
  | "ai"
  | "partners"
  | "audits"
  | "overviewExecutive"
  | "overviewHr"
  | "overviewGeneral";

export interface NavigationItem {
  key: string;
  href: string;
  labelKey: NavLabelKey;
  iconName:
    | "chart"
    | "folder"
    | "box"
    | "layers"
    | "shield"
    | "users"
    | "bot"
    | "handshake"
    | "scroll"
    | "settings";
  policies?: PolicyCode[];
  /** Prefix path kích hoạt menu (VD settings gồm `/roles`, `/users`, `/industries`, `/audits`). */
  matchPrefixes?: readonly string[];
  hidden?: boolean;
  /** Màn con (phân hệ 1.x) — hiện dưới viên thuốc khi menu cha đang active. */
  children?: readonly NavigationChild[];
}

export interface NavigationChild {
  key: string;
  href: string;
  labelKey: NavLabelKey;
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
    key: "overview",
    href: PATHS.HOME,
    labelKey: "overview",
    iconName: "chart",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.DASHBOARD), "Dashboard.ExecutiveRead"),
    matchPrefixes: [PATHS.HOME, "/overview"],
    children: [
      { key: "executive", href: PATHS.OVERVIEW.EXECUTIVE, labelKey: "overviewExecutive" },
      { key: "hr", href: PATHS.OVERVIEW.HR, labelKey: "overviewHr" },
      { key: "general", href: PATHS.OVERVIEW.GENERAL, labelKey: "overviewGeneral" },
    ],
  },
  {
    // Phân hệ 2 — Dự án: Danh mục dự án (2.1) + Chi tiết dự án 360 (2.2, mở từ danh mục).
    key: "projectBase",
    href: PATHS.PROJECT_BASE.PORTFOLIO,
    labelKey: "projectBase",
    iconName: "folder",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PROJECT), "Project.ReadAll"),
    matchPrefixes: [PATHS.PROJECT_BASE.ROOT],
  },
  {
    key: "products",
    href: PATHS.PRODUCTS.ROOT,
    labelKey: "products",
    iconName: "box",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PRODUCT), "Product.ReadAll"),
  },
  {
    key: "saas",
    href: PATHS.SAAS.ROOT,
    labelKey: "saas",
    iconName: "layers",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PRODUCT), "Product.ReadAll"),
    matchPrefixes: [PATHS.SAAS.ROOT],
  },
  {
    key: "crm",
    href: PATHS.CRM.ROOT,
    labelKey: "crm",
    iconName: "handshake",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PARTNER), "Partner.ReadAll"),
    matchPrefixes: [PATHS.CRM.ROOT],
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
    // Phân hệ 6 — Cấu hình hệ thống: gom Phân quyền (6.2), Tài khoản (6.2), Lĩnh vực (6.3), Nhật ký (6.6).
    key: "settings",
    href: PATHS.ROLES.ROOT,
    labelKey: "settings",
    iconName: "settings",
    policies: [
      "Project.ReadAll",
      "Role.ReadAll",
      "User.ReadAll",
      "Industry.ReadAll",
      "AuditLog.ReadAll",
    ],
    matchPrefixes: [
      PATHS.PROJECTS.ROOT,
      PATHS.ROLES.ROOT,
      PATHS.USERS.ROOT,
      PATHS.INDUSTRIES.ROOT,
      PATHS.AUDITS.ROOT,
    ],
  },
];

/** Href thực tế khi click menu — settings mở tab đầu tiên mà tài khoản có quyền xem danh sách. */
export const resolveNavHref = (
  item: NavigationItem,
  can: (policy: PolicyCode) => boolean,
): string => {
  if (item.key !== "settings") return item.href;
  if (can("Project.ReadAll")) return PATHS.PROJECTS.ROOT;
  if (can("Role.ReadAll")) return PATHS.ROLES.ROOT;
  if (can("User.ReadAll")) return PATHS.USERS.ROOT;
  if (can("Industry.ReadAll")) return PATHS.INDUSTRIES.ROOT;
  if (can("AuditLog.ReadAll")) return PATHS.AUDITS.ROOT;
  return item.href;
};

export const isNavItemActive = (item: NavigationItem, pathname: string): boolean => {
  const prefixes = item.matchPrefixes ?? [item.href];
  return prefixes.some((prefix) => {
    if (prefix === PATHS.HOME) return pathname === PATHS.HOME;
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });
};
