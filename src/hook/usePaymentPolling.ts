import basket from "@/actions/basket";
import { useCallback, useEffect, useRef, useState } from "react";

export const usePaymentPolling = (orderCode?: string, token?: string) => {
    const [data, setData] = useState<any>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const stopPolling = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };

    const fetchStatus = useCallback(async () => {
        if (!orderCode || !token) return;

        try {
            const res = await basket.paymentStatus(orderCode, token);
            setData(res?.data);
            const isPaid = res?.data?.isPaid;
            const isExpired = res?.data?.isExpired;
            if (isPaid || isExpired) {
                stopPolling();
            }
        } catch (error) {
            console.log(error);
        }
    }, [orderCode, token]);

    useEffect(() => {
        if (!orderCode || !token) 
            return;

        fetchStatus();
        intervalRef.current = setInterval(() => {
            fetchStatus();
        }, 3000);

        return () => {
            stopPolling();
        };
    }, [fetchStatus, orderCode, token]);

    return {
        data,
        stopPolling,
        refetch: fetchStatus,
    };
};