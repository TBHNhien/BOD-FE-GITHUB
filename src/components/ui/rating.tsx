"use client"

import { cn } from "@/lib/utils";
import { Star } from "lucide-react";
import { useState } from "react";

interface Props {
    value?: number;
    onChange?: (value: number) => void;
    size?: number;
    className?: string;
    readOnly?: boolean
}

export function Rating(props: Props) {
    const { value = 0, onChange, size = 20, className, readOnly } = props;
    const [hover, setHover] = useState<number | null> (null);
    return (
        <div className={cn("flex gap-1", className)}>
            {[...Array(5)].map((_, i) => {
                const starValue = i + 1
                return(
                    <button
                        key={i}
                        disabled={readOnly}
                        onClick={() => {
                            if(!readOnly) onChange?.(starValue);
                        }}
                        onMouseEnter={() => !readOnly && setHover(starValue)}
                        onMouseLeave={() => !readOnly && setHover(null)}
                        className="focus:outline-none"
                    >
                        <Star 
                            size={size}
                            fill={starValue <= (hover ?? value) ? "#facc15" : "transparent"}
                            stroke={starValue <= (hover ?? value) ? "#facc15" : "gray"}
                            className={cn("transition-all", !readOnly && "cursor-pointer")}
                        />
                    </button>
                )
            })}
        </div>
    )

}