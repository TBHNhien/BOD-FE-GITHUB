import React from "react";
import { ORDER_META, ORDER_STEPS, OrderEnum } from "@/constants/order";
import { formatDate, formatTime } from "@/lib/helper";

interface OrderTimelineProps {
  status: OrderEnum;
  createdTime?: string;
}

const OrderTimeline = ({ status, createdTime }: OrderTimelineProps) => {
  const currentStepIndex = ORDER_STEPS.indexOf(status);
  const totalSteps = ORDER_STEPS.length;
  const edgeOffset = 8; 
  const activeWidth = currentStepIndex <= 0 ? "0%"  : `calc((100% - ${edgeOffset * 2}%) * ${currentStepIndex / (totalSteps - 1)})`;
  return (
    <div className="w-full bg-white">
      <div className="relative w-full">
        <div
          className="absolute top-5 h-[2px] bg-[#D4D4D8]"
          style={{
            left: `${edgeOffset}%`,
            right: `${edgeOffset}%`,
          }}
        />
        <div
          className="absolute top-5 h-[2px] bg-[#EB5E25] transition-all duration-300"
          style={{
            left: `${edgeOffset}%`,
            width: activeWidth,
          }}
        />

        <div className="relative w-full h-[120px]">
          {ORDER_STEPS.map((step, index) => {
            const isActive = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const Icon = ORDER_META[step].icon;
            const leftPercent = edgeOffset + (index / (totalSteps - 1)) * (100 - edgeOffset * 2);

            return (
              <div
                key={step}
                className="absolute flex flex-col items-center"
                style={{
                  left: `${leftPercent}%`,
                  transform: "translateX(-50%)",
                }}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white ${
                    isActive
                      ? "border-[#EB5E25] text-[#EB5E25]"
                      : "border-[#D4D4D8] text-[#A1A1AA]"
                  }`}
                >
                  <Icon size={24} />
                </div>
                <p
                  className={`mt-4 text-center text-sm 2xl:text-base ${
                    isCurrent
                      ? "font-medium text-[#0A0A0A]"
                      : "text-[#737373]"
                  }`}
                >
                  {ORDER_META[step].label}
                </p>
                {index === 0 && createdTime && (
                  <span className="text-center text-base 2xl:text-lg text-[#737373]">
                    {formatTime(createdTime)} {formatDate(createdTime)}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OrderTimeline;