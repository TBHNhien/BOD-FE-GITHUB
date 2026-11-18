import { MENU_POLICY_KEYS, menuPolicies, type PolicyCode } from "@/shared/config/policies";
import { PATHS } from "@/shared/config/paths";

export type NavLabelKey = "overview" | "projects" | "products" | "aiAgents" | "partners";

export interface NavigationItem {
  key: string;
  href: string;
  labelKey: NavLabelKey;
  iconName: "chart" | "folder" | "box" | "bot" | "handshake";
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
    key: "ai-agents",
    href: PATHS.AI_AGENTS.ROOT,
    labelKey: "aiAgents",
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
