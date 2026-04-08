"use client";

import * as React from "react";
import * as Progress from "@radix-ui/react-progress";

interface ScoreRangeProps {
  value: number; 
  max?: number; 
}

export default function ScoreRange({
    value,
    max = 100,
}: ScoreRangeProps) {
    const percent = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className="w-full rounded-full bg-[#D4D4D4] h-2 overflow-hidden">
            <Progress.Root
                className="relative h-full w-full overflow-hidden rounded-full"
                value={percent}
            >
                <Progress.Indicator
                    className="h-full rounded-full bg-[#EB5E25] transition-all duration-500 ease-in-out"
                    style={{ width: `${percent}%` }}
                />
            </Progress.Root>
        </div>
    );
}