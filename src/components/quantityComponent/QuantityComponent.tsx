"use client";

import React, { useEffect, useState } from "react";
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
  commitMode?: "change" | "blur";
}

export default function QuantitySelector({
  value,
  min = 1,
  max = 50,
  onChange,
  onDecreaseAtMin,
  disableDecreaseAtMin = true,
  disabled = false,
  commitMode = "change",
}: Props) {
    const [draftValue, setDraftValue] = useState<string>(String(value));

    useEffect(() => {
        setDraftValue(String(value));
    }, [value]);

    const clampValue = (num: number) => {
        if (Number.isNaN(num)) 
            return min;
        return Math.min(Math.max(num, min), max);
    };

    const syncDraft = (nextValue: number) => {
        setDraftValue(String(nextValue));
    };

    const commitValue = (nextValue: number) => {
        const clampedValue = clampValue(nextValue);
        syncDraft(clampedValue);
        onChange(clampedValue);
    };

    const decrease = () => {
        if (value > min) {
            commitValue(value - 1);
            return;
        }

        onDecreaseAtMin?.();
    };
    

    const increase = () => {
        if (value < max) {
            commitValue(value + 1);
        } else {
            showCustomToast({
                message: `Số lượng tối đa là ${max}`,
                type: "error",
            });
        }
    };

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;
        setDraftValue(rawValue);

        if (rawValue === "") {
            return;
        }

        const numericValue = Number(rawValue);

        if (Number.isNaN(numericValue)) 
            return;

        if (commitMode === "blur") {
            return;
        }

        if (numericValue > max) {
            showCustomToast({
                message: `Số lượng còn lại của sản phẩm này là ${max}`,
                type: "error",
            });

            commitValue(max);
            return;
        }

        commitValue(numericValue);
    };

    const handleBlur = () => {
        const trimmedValue = draftValue.trim();

        if (trimmedValue === "") {
            syncDraft(value);
            return;
        }

        const numericValue = Number(trimmedValue);

        if (Number.isNaN(numericValue)) {
            syncDraft(value);
            return;
        }

        if (numericValue > max) {
            showCustomToast({
                message: `Số lượng còn lại của sản phẩm này là ${max}`,
                type: "error",
            });
        }

        const clampedValue = clampValue(numericValue);

        if (commitMode === "blur") {
            commitValue(clampedValue);
            return;
        }

        syncDraft(clampedValue);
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
                value={draftValue}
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