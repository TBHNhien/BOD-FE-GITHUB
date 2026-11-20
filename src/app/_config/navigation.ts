import { MENU_POLICY_KEYS, menuPolicies, type PolicyCode } from "@/shared/config/policies";
import { PATHS } from "@/shared/config/paths";

export type NavLabelKey = "overview" | "projects" | "products" | "industries" | "ai" | "partners";

export interface NavigationItem {
  key: string;
  href: string;
  labelKey: NavLabelKey;
  iconName: "chart" | "folder" | "box" | "layers" | "bot" | "handshake";
  policies?: PolicyCode[];
}

export const APP_NAVIGATION: NavigationItem[] = [
  {
    key: "overview",
    href: PATHS.HOME,
    labelKey: "overview",
    iconName: "chart",
    policies: menuPolicies(MENU_POLICY_KEYS.DASHBOARD),
  },
  {
    key: "projects",
    href: PATHS.PROJECTS.ROOT,
    labelKey: "projects",
    iconName: "folder",
    policies: menuPolicies(MENU_POLICY_KEYS.PROJECT),
  },
  {
    key: "products",
    href: PATHS.PRODUCTS.ROOT,
    labelKey: "products",
    iconName: "box",
    policies: [...menuPolicies(MENU_POLICY_KEYS.PRODUCT), "Product.ReadAll", "Product.Read"],
  },
  {
    // Danh mục dùng chung cho Dự án và Sản phẩm — BE chưa có quyền Menu riêng nên gate theo quyền đọc danh sách.
    key: "industries",
    href: PATHS.INDUSTRIES.ROOT,
    labelKey: "industries",
    iconName: "layers",
    policies: ["Industry.ReadAll"],
  },
  {
    key: "ai",
    href: PATHS.AI.ROOT,
    labelKey: "ai",
    iconName: "bot",
    policies: menuPolicies(MENU_POLICY_KEYS.AI_AGENT),
  },
  {
    key: "partners",
    href: PATHS.PARTNERS.ROOT,
    labelKey: "partners",
    iconName: "handshake",
    policies: menuPolicies(MENU_POLICY_KEYS.PARTNER),
  },
];
