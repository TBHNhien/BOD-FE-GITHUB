import { getProvinces } from "@/actions/common";
import { useEffect, useState } from "react";

export const useProvinces = () => {
    const [data, setData] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const fetchData = async (pageNumber: number) => {
        if (loading) return;

        try {
            setLoading(true);
            const res = await getProvinces(pageNumber, 10);

            setData((prev) => [...prev, ...res.data.items]);
            setTotalPage(res.data.totalPage);
            setPage(pageNumber);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData(1);
    }, []);

    const loadMore = () => {
        if (page < totalPage && !loading) {
        fetchData(page + 1);
        }
    };

    return {
        provinces: data,
        loadMore,
        loading,
    };
};