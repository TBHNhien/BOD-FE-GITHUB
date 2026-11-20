import Image from "next/image";
import { cn } from "@/shared/utils/cn";

/** Logo gốc từ mebisoft.com (`images/logo/logo.svg`): chữ Mebisoft + slogan, viewBox 116×40. */
const LOGO_RATIO = 40 / 116;

interface BrandMarkProps {
  className?: string;
  /** Chiều rộng hiển thị; chiều cao tự tính theo đúng tỉ lệ logo. Website dùng 116 (header) – 150 (footer). */
  width?: number;
}

export const BrandMark = ({ className, width = 116 }: BrandMarkProps) => (
  <Image
    src="/mebisoft-logo.svg"
    alt="Mebisoft — Minh Bạch • Chuyên Nghiệp • Hiệu Quả"
    width={width}
    height={Math.round(width * LOGO_RATIO)}
    priority
    className={cn("h-auto shrink-0 select-none", className)}
  />
);
