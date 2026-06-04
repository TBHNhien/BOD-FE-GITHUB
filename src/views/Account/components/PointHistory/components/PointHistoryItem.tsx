import Image from "next/image";
import { appImages } from "@/constants/appInfo";
import { genDescription } from "../utils";
import { PointHistoryItemData } from "../types";
import { useIsMobile } from "@/hook/useIsMobile";
import { formatDateTime } from "@/lib/helper";

interface PointHistoryItemProps {
  item: PointHistoryItemData;
}

export default function PointHistoryItem({
  item,
}: PointHistoryItemProps) {
  const isUsed = item.point < 0;
  const isMobile = useIsMobile();

  return (
    <div className="flex w-full items-center justify-between gap-4">
      <Image
        src={isUsed ? appImages.Illustrations : appImages.lllustrations}
        alt={isUsed ? "voucher" : "coin"}
        width={isMobile ? 24 : 32}
        height={isMobile ? 24 : 32}
      />

      <div className="flex flex-1 flex-col items-start justify-center">
        <p className="text-sm font-bold text-[#0A0A0A] md:text-base">
          {item.couponName || "Điểm thưởng"}
        </p>

        <p className="text-xs md:text-sm text-[#737373]">
          {genDescription(item, item.type === "OrderCompleted")}
        </p>

        <span className="text-xs md:text-sm text-[#737373]">
          {formatDateTime(item.createdTime,false)}
        </span>
      </div>

      <p
        className="text-sm font-bold whitespace-nowrap"
        style={{ color: isUsed ? "#EF4444" : "#028037" }}
      >
        {item.point > 0 ? `+${item.point}` : item.point} điểm
      </p>
    </div>
  );
}