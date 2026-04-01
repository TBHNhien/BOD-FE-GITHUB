import { useEffect, useState } from "react";
import { getWards } from "@/actions/common";

export const useWards = (provinceId?: number | null) => {
    const [data, setData] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const fetchData = async (pageNumber: number, reset = false) => {
        if (!provinceId || loading) 
            return;
        try {
            setLoading(true);
            const res = await getWards(pageNumber, 34, provinceId);
            setData((prev) => {
                if (reset) 
                    return res.data.items;

                const newItems = res.data.items.filter(
                    (item: any) => !prev.some((p) => p.id === item.id)
                );

                return [...prev, ...newItems];
            });
            setTotalPage(res.data.totalPage);
            setPage(pageNumber);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (provinceId) {
            setData([]);
            setPage(1);
            setTotalPage(1);
            fetchData(1, true);
        } else {
            setData([]);
            setPage(1);
            setTotalPage(1);
        }
    }, [provinceId]);

    const loadMore = () => {
        if (page < totalPage && !loading) {
            fetchData(page + 1);
        }
    };

    return {
        wards: data,
        loadMore,
        loading,
    };
};