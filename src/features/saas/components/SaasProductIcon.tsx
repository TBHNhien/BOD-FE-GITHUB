import {
  BarChart3,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  ClipboardList,
  Cpu,
  Database,
  FileSignature,
  Headset,
  LayoutGrid,
  Package,
  ScanText,
  ShieldCheck,
  ShoppingBag,
  Store,
  Users,
} from "lucide-react";
import { cn } from "@/shared/utils/cn";

interface SaasProductIconProps {
  productId: string;
  productName?: string;
  className?: string;
}

type IconKey =
  | "headset"
  | "bot"
  | "ocr"
  | "sign"
  | "shield"
  | "database"
  | "ecom"
  | "pos"
  | "package"
  | "form"
  | "grid"
  | "users"
  | "crm"
  | "book"
  | "chart"
  | "cpu";

const FALLBACK_KEYS: readonly IconKey[] = [
  "crm",
  "chart",
  "grid",
  "package",
  "database",
  "cpu",
  "form",
  "book",
];

const resolveIconKey = (key: string): IconKey => {
  if (/call\s*center|tong\s*dai|contact\s*center/.test(key)) return "headset";
  if (/chatbot|chat\b/.test(key)) return "bot";
  if (/ocr|mobiai|\bai\b/.test(key)) return "ocr";
  if (/sign|ky\s*so|hop\s*dong\s*so/.test(key)) return "sign";
  if (/smart\s*contract|blockchain/.test(key)) return "shield";
  if (/data\s*warehouse|dwh|\bbi\b/.test(key)) return "database";
  if (/e-?com|commerce|thuong\s*mai/.test(key)) return "ecom";
  if (/\bpos\b|ban\s*hang/.test(key)) return "pos";
  if (/\bcpg\b|fmcg|kho|supply/.test(key)) return "package";
  if (/\bform\b|bieu\s*mau/.test(key)) return "form";
  if (/\bone\b|workspace|portal/.test(key)) return "grid";
  if (/\bhr\b|hrm|nhan\s*su|kpi/.test(key)) return "users";
  if (/\bcrm\b|cdp|sales|khach\s*hang/.test(key)) return "crm";
  if (/context|knowledge|wiki|doc/.test(key)) return "book";

  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_KEYS[hash % FALLBACK_KEYS.length]!;
};

const renderIcon = (key: IconKey, iconClass: string) => {
  switch (key) {
    case "headset":
      return <Headset className={iconClass} aria-hidden />;
    case "bot":
      return <Bot className={iconClass} aria-hidden />;
    case "ocr":
      return <ScanText className={iconClass} aria-hidden />;
    case "sign":
      return <FileSignature className={iconClass} aria-hidden />;
    case "shield":
      return <ShieldCheck className={iconClass} aria-hidden />;
    case "database":
      return <Database className={iconClass} aria-hidden />;
    case "ecom":
      return <ShoppingBag className={iconClass} aria-hidden />;
    case "pos":
      return <Store className={iconClass} aria-hidden />;
    case "package":
      return <Package className={iconClass} aria-hidden />;
    case "form":
      return <ClipboardList className={iconClass} aria-hidden />;
    case "grid":
      return <LayoutGrid className={iconClass} aria-hidden />;
    case "users":
      return <Users className={iconClass} aria-hidden />;
    case "crm":
      return <BriefcaseBusiness className={iconClass} aria-hidden />;
    case "book":
      return <BookOpen className={iconClass} aria-hidden />;
    case "chart":
      return <BarChart3 className={iconClass} aria-hidden />;
    case "cpu":
      return <Cpu className={iconClass} aria-hidden />;
  }
};

export const SaasProductIcon = ({
  productId,
  productName = "",
  className = "size-5",
}: SaasProductIconProps) => {
  const normalized = `${productId} ${productName}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();

  return (
    <span className="bg-primary/10 text-primary inline-flex size-9 shrink-0 items-center justify-center rounded-xl">
      {renderIcon(resolveIconKey(normalized), cn("size-5", className))}
    </span>
  );
};
