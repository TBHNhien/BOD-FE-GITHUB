import { PointHistoryTab } from "../types";

interface PointHistoryTabsProps {
  value: PointHistoryTab;
  onChange: (value: PointHistoryTab) => void;
}

export default function PointHistoryTabs({
  value,
  onChange,
}: PointHistoryTabsProps) {
  return (
    <div className="flex w-full rounded-md bg-[#F5F5F5] px-[3px] py-1">
      <button
        type="button"
        onClick={() => onChange("earned")}
        className={`flex-1 rounded-md p-1 text-center text-sm text-[#0A0A0A] ${
          value === "earned"
            ? "bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]"
            : ""
        }`}
      >
        Số điểm đã nhận
      </button>

      <button
        type="button"
        onClick={() => onChange("used")}
        className={`flex-1 rounded-md p-1 text-center text-sm text-[#0A0A0A] ${
          value === "used"
            ? "bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]"
            : ""
        }`}
      >
        Số điểm đã dùng
      </button>
    </div>
  );
}