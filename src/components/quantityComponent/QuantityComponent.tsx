"use client";
import { Minus, Plus } from "lucide-react";
import { useDispatch } from "react-redux";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface Props {
    value: number,
    min?: number,
    max?: number,
    onIncrease: () => void,
    onDecrease: () => void
}

const QuantityComponent = (props: Props) => {
    const dispatch = useDispatch();
    const { value, min, max, onIncrease, onDecrease } = props;

    return (
        <div className="flex items-center">
            <Button
                className="w-8 h-8 p-0 border border-gray-300 bg-white rounded-full hover:bg-transparent hover:text-gray-700"
                type="button"
                disabled={value === min}
                variant="outline"
                onClick={onDecrease}
            >
                <Minus className="w-4 h-4"/>
            </Button>
            <Input 
                readOnly
                value={value}
                className="w-12 text-center bg-transparent border-none"
            />
            <Button
                className="w-8 h-8 p-0 border border-gray-300 bg-white rounded-full hover:bg-transparent"
                type="button"
                onClick={onIncrease}
                disabled={value === max}
            >
                <Plus className="w-4 h-4"/>
            </Button>
        </div>
    )
}

export default QuantityComponent;