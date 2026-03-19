import { useEffect, useState } from "react";

export const useCountUp = (
    end: number,
    duration: number,
    start: number = 0,
    trigger: boolean = false
) => {
    const [value, setValue] = useState(start);

    useEffect(() => {
        if (!trigger) 
            return;

        let startTime: number | null = null;

        const animate = (currentTime: number) => {
            if (!startTime) 
                startTime = currentTime;

            const progress = Math.min((currentTime - startTime) / duration, 1);
            const currentValue = Math.floor(progress * (end - start) + start);

            setValue(currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [trigger, end, duration, start]);

    return value;
};