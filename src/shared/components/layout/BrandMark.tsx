import Image from "next/image";
import { cn } from "@/shared/utils/cn";

interface BrandMarkProps {
  className?: string;
  width?: number;
  height?: number;
}

export const BrandMark = ({ className, width = 132, height = 34 }: BrandMarkProps) => (
  <Image
    src="/mebisoft-logo.svg"
    alt="Mebisoft"
    width={width}
    height={height}
    priority
    className={cn("h-auto shrink-0 select-none", className)}
  />
);
