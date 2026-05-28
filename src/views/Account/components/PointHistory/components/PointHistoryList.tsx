import { PointHistoryItemData } from "../types";
import PointHistoryItem from "./PointHistoryItem";

interface PointHistoryListProps {
  items: PointHistoryItemData[];
}

export default function PointHistoryList({
  items,
}: PointHistoryListProps) {
  return (
    <div className="flex w-full flex-col">
      {items.map((item, index) => (
        <div key={item.id}
          className={`
            py-4
            ${index !== items.length - 1 ? 'border-b border-[#E5E5E5]' : ''}
          `}>
          <PointHistoryItem item={item} />
        </div>
      ))}
    </div>
  );
}