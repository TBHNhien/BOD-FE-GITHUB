import { BookOpen, Bot, Database, Headset, Layers, ShieldCheck, Store, Users } from "lucide-react";

interface SaasProductIconProps {
  productId: string;
  className?: string;
}

export const SaasProductIcon = ({ productId, className = "size-5" }: SaasProductIconProps) => {
  switch (productId) {
    case "crm-callcenter":
      return <Headset className={className} aria-hidden />;
    case "cdp":
      return <Layers className={className} aria-hidden />;
    case "kpi-hrm":
      return <Users className={className} aria-hidden />;
    case "data-warehouse":
      return <Database className={className} aria-hidden />;
    case "ecommerce-pos":
      return <Store className={className} aria-hidden />;
    case "ai-chatbot":
      return <Bot className={className} aria-hidden />;
    case "context-hub":
      return <BookOpen className={className} aria-hidden />;
    case "smart-contract":
      return <ShieldCheck className={className} aria-hidden />;
    default:
      return <Layers className={className} aria-hidden />;
  }
};
