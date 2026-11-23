import { MENU_POLICY_KEYS, menuPolicies, type PolicyCode } from "@/shared/config/policies";
import { PATHS } from "@/shared/config/paths";

export type NavLabelKey =
  "overview" | "projects" | "products" | "industries" | "roles" | "users" | "ai" | "partners";

export interface NavigationItem {
  key: string;
  href: string;
  labelKey: NavLabelKey;
  iconName: "chart" | "folder" | "box" | "layers" | "shield" | "users" | "bot" | "handshake";
  policies?: PolicyCode[];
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
  },
  {
    key: "roles",
    href: PATHS.ROLES.ROOT,
    labelKey: "roles",
    iconName: "shield",
    policies: ["Role.ReadAll"],
  },
  {
    key: "users",
    href: PATHS.USERS.ROOT,
    labelKey: "users",
    iconName: "users",
    policies: ["User.ReadAll"],
  },
  {
    key: "ai",
    href: PATHS.AI.ROOT,
    labelKey: "ai",
    iconName: "bot",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.AI_AGENT), "AiAgent.ReadAll"),
  },
  {
    key: "partners",
    href: PATHS.PARTNERS.ROOT,
    labelKey: "partners",
    iconName: "handshake",
    policies: visibleWhen(menuPolicies(MENU_POLICY_KEYS.PARTNER), "Partner.ReadAll"),
  },
];
