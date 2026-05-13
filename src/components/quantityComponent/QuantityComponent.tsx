"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";
// import "./style.css";
import { showCustomToast } from "../toast/CustomToast";

interface Props {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  onDecreaseAtMin?: () => void;
  disableDecreaseAtMin?: boolean;
  disabled?: boolean;
}

export default function QuantitySelector({
  value,
  min = 1,
  max = 50,
  onChange,
  onDecreaseAtMin,
  disableDecreaseAtMin = true,
  disabled = false,
}: Props) {
    const clampValue = (num: number) => {
        if (Number.isNaN(num)) 
            return min;
        return Math.min(Math.max(num, min), max);
    };

    const decrease = () => {
        if (value > min) {
        onChange(value - 1);
            return;
        }

        onDecreaseAtMin?.();
    };
    

    const increase = () => {
        if (value < max) {
            onChange(value + 1);
        } else {
            showCustomToast({
                message: `Số lượng tối đa là ${max}`,
                type: "error",
            });
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;

        if (rawValue === "") {
            onChange(0);
            return;
        }

        const numericValue = Number(rawValue);

        if (Number.isNaN(numericValue)) 
            return;
        if (numericValue > max) {
            showCustomToast({
                message: `Số lượng còn lại của sản phẩm này là ${max}`,
                type: "error",
            });

            onChange(max);
            return;
        }
        onChange(clampValue(numericValue));
    };

    const handleBlur = () => {
        if (!value || value < min) {
            onChange(min);
            return;
        }

        if (value > max) {
            onChange(max);
        }
    };

    return (
        <div className="flex items-center h-[32px] md:h-[40px] border border-gray-300 rounded-[8px] overflow-hidden bg-white">
            <button
                type="button"
                onClick={decrease}
                disabled={disabled || (value <= min && disableDecreaseAtMin)}
                className="w-[40px] h-full flex items-center justify-center text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Minus size={16} />
            </button>

            <input
                type="number"
                value={value === 0 ? "" : value}
                min={min}
                max={max}
                onChange={handleInput}
                onBlur={handleBlur}
                onFocus={(e) => !disabled && e.target.select()}
                disabled={disabled}
                className="w-[40px] text-center outline-none border-none text-sm font-medium leading-5 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />

            <button
                type="button"
                onClick={increase}
                disabled={disabled || value >= max}
                className="w-[40px] h-full flex items-center justify-center text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Plus size={16} />
            </button>
        </div>
    );
}