import React from "react";
import { ORDER_META, ORDER_STEPS, OrderEnum } from "@/constants/order";
import { formatDate, formatTime } from "@/lib/helper";

interface OrderTimelineProps {
  status: OrderEnum;
  createdTime?: string;
}

const DESKTOP_EDGE_OFFSET = 8;
const MOBILE_LINE_HEIGHT = 56;

const OrderTimeline = ({ status, createdTime }: OrderTimelineProps) => {
  const currentStepIndex = ORDER_STEPS.indexOf(status);
  const totalSteps = ORDER_STEPS.length;

  const activeWidth = currentStepIndex <= 0 ? "0%" : `calc((100% - ${DESKTOP_EDGE_OFFSET * 2}%) * ${currentStepIndex / (totalSteps - 1)})`;

  return (
    <div className="w-full bg-white">
      <div className="block md:hidden">
        <div className="flex flex-col">
          {ORDER_STEPS.map((step, index) => {
            const isActive = index <= currentStepIndex;
            const isCurrent = index === currentStepIndex;
            const isLast = index === ORDER_STEPS.length - 1;
            const Icon = ORDER_META[step].icon;

            return (
              <div key={step} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 bg-white ${
                      isActive
                        ? "border-[#EB5E25] text-[#EB5E25]"
                        : "border-[#D4D4D8] text-[#A1A1AA]"
                    }`}
                  >
                    <Icon size={24} />
                  </div>

                  {!isLast && (
                    <div
                      className={`w-[2px] ${
                        index < currentStepIndex
                          ? "bg-[#EB5E25]"
                          : "bg-[#D4D4D8]"
                      }`}
                      style={{ minHeight: MOBILE_LINE_HEIGHT }}
                    />
                  )}
                </div>

                <div
                  className={`flex flex-1 flex-col pt-1 ${!isLast ? "min-h-[104px]" : ""}`}
                >
                  <p
                    className={`text-sm ${
                      isCurrent
                        ? "font-medium text-[#0A0A0A]"
                        : "text-[#737373]"
                    }`}
                  >
                    {ORDER_META[step].label}
                  </p>

                  {index === 0 && createdTime && (
                    <span className="mt-1 text-sm text-[#737373]">
                      {formatTime(createdTime)} {formatDate(createdTime)}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="hidden md:block">
        <div className="relative w-full">
          <div
            className="absolute top-5 h-[2px] bg-[#D4D4D8]"
            style={{
              left: `${DESKTOP_EDGE_OFFSET}%`,
              right: `${DESKTOP_EDGE_OFFSET}%`,
            }}
          />
          <div
            className="absolute top-5 h-[2px] bg-[#EB5E25] transition-all duration-300"
            style={{
              left: `${DESKTOP_EDGE_OFFSET}%`,
              width: activeWidth,
            }}
          />

          <div className="relative h-[120px] w-full">
            {ORDER_STEPS.map((step, index) => {
              const isActive = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const Icon = ORDER_META[step].icon;
              const leftPercent =
                DESKTOP_EDGE_OFFSET +
                (index / (totalSteps - 1)) * (100 - DESKTOP_EDGE_OFFSET * 2);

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
                    <span className="text-center text-base text-[#737373] 2xl:text-lg">
                      {formatTime(createdTime)} {formatDate(createdTime)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTimeline;