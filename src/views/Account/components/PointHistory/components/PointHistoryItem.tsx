import Image from "next/image";
import { appImages } from "@/constants/appInfo";
import { formatPointDateTime } from "../utils";
import { PointHistoryItemData } from "../types";
import { useIsMobile } from "@/hook/useIsMobile";

interface PointHistoryItemProps {
  item: PointHistoryItemData;
}

export default function PointHistoryItem({
  item,
}: PointHistoryItemProps) {
  const isEarned = item.type === "earned";
  const isMobile = useIsMobile();

  return (
    <div className="flex w-full items-center justify-between gap-4">
      <Image
        src={appImages.lllustrations}
        alt="lllustrations"
        width={isMobile ? 24 : 32}
        height={isMobile ? 24 : 32}
      />

      <div className="flex flex-1 flex-col items-start justify-center">
        <p className="text-sm font-bold text-[#0A0A0A] md:text-base">
          {item.title}
        </p>

        <span className="text-xs text-[#737373] md:text-sm">
          {formatPointDateTime(item.createdAt)}
        </span>
      </div>

      <p
        className="text-sm font-bold"
        style={{ color: isEarned ? "#028037" : "#EF4444" }}
      >
        {isEarned ? "+" : "-"}
        {item.point} điểm
      </p>
    </div>
  );
}