import { Minus, Plus } from "lucide-react";
import React from "react";

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: (e: React.MouseEvent) => void;
  onDecrease: (e: React.MouseEvent) => void;
  className?: string;
}

const QuantitySelector = ({
  quantity,
  onIncrease,
  onDecrease,
  className = ""
}: QuantitySelectorProps) => {

  return (
    <div
      className={className}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      {!quantity ? (
        <button
          onClick={onIncrease}
          className={`flex h-6 w-6 items-center justify-center rounded-full bg-[#EB5E25] text-white hover:opacity-90 shadow-md`}
        >
          <Plus size={16} />
        </button>
      ) : (
        <div className={`flex h-6 items-center rounded-full border border-[#E5E5E5] bg-white shadow-md`}>
          <button
            onClick={onDecrease}
            className="flex h-full w-6 items-center justify-center text-[#737373] hover:text-[#0A0A0A]"
          >
            <Minus size={16} />
          </button>
          <span className="w-5 text-center text-sm font-medium text-[#0A0A0A]">
            {quantity}
          </span>
          <button
            onClick={onIncrease}
            className="flex h-full w-6 items-center justify-center text-[#737373] hover:text-[#0A0A0A]"
          >
            <Plus size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default QuantitySelector;