import { MENU_POLICY_KEYS, menuPolicies, type PolicyCode } from "@/shared/config/policies";
import { PATHS } from "@/shared/config/paths";

export type NavLabelKey =
  | "overview"
  | "projects"
  | "products"
  | "industries"
  | "access"
  | "roles"
  | "users"
  | "ai"
  | "partners"
  | "audits";

export interface NavigationItem {
  key: string;
  href: string;
  labelKey: NavLabelKey;
  iconName:
    "chart" | "folder" | "box" | "layers" | "shield" | "users" | "bot" | "handshake" | "scroll";
  policies?: PolicyCode[];
  /** Prefix path kích hoạt menu (VD access gồm cả `/roles` và `/users`). */
  matchPrefixes?: readonly string[];
  hidden?: boolean;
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
  },
  {
    key: "projects",
    href: PATHS.PROJECTS.ROOT,
    labelKey: "projects",
    iconName: "folder",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PROJECT), "Project.ReadAll"),
  },
  {
    key: "products",
    href: PATHS.PRODUCTS.ROOT,
    labelKey: "products",
    iconName: "box",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PRODUCT), "Product.ReadAll"),
  },
  {
    // Danh mục dùng chung cho Dự án và Sản phẩm — BE không có quyền Menu riêng.
    key: "industries",
    href: PATHS.INDUSTRIES.ROOT,
    labelKey: "industries",
    iconName: "layers",
    policies: ["Industry.ReadAll"],
    hidden: true,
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
    key: "partners",
    href: PATHS.PARTNERS.ROOT,
    labelKey: "partners",
    iconName: "handshake",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PARTNER), "Partner.ReadAll"),
    hidden: true,
  },
  {
    // Gộp Phân quyền + Tài khoản; mặc định vào `/roles`.
    key: "access",
    href: PATHS.ROLES.ROOT,
    labelKey: "access",
    iconName: "shield",
    policies: ["Role.ReadAll", "User.ReadAll"],
    matchPrefixes: [PATHS.ROLES.ROOT, PATHS.USERS.ROOT],
  },
  {
    key: "audits",
    href: PATHS.AUDITS.ROOT,
    labelKey: "audits",
    iconName: "scroll",
    policies: ["AuditLog.ReadAll"],
    hidden: true,
  },
];

/** Href thực tế khi click menu — access ưu tiên Phân quyền nếu có quyền. */
export const resolveNavHref = (
  item: NavigationItem,
  can: (policy: PolicyCode) => boolean,
): string => {
  if (item.key !== "access") return item.href;
  if (can("Role.ReadAll")) return PATHS.ROLES.ROOT;
  if (can("User.ReadAll")) return PATHS.USERS.ROOT;
  return item.href;
};

export const isNavItemActive = (item: NavigationItem, pathname: string): boolean => {
  const prefixes = item.matchPrefixes ?? [item.href];
  return prefixes.some((prefix) => {
    if (prefix === PATHS.HOME) return pathname === PATHS.HOME;
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });
};
