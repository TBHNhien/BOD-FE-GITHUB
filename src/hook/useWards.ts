import { useEffect, useRef, useState } from "react";
import { getWards } from "@/actions/common";

type Ward = {
  id: number;
  name: string;
  nameEn: string;
  code: string;
};

const normalizeText = (value?: string | null) => (value ?? "").trim().toLowerCase();

export const useWards = (
    provinceId?: number | null,
    targetWardName?: string | null
) => {
    const [data, setData] = useState<Ward[]>([]);
    const [page, setPage] = useState(1);
    const [totalPage, setTotalPage] = useState(1);
    const [loading, setLoading] = useState(false);

    const loadingRef = useRef(false);

    const fetchData = async (pageNumber: number, reset = false) => {
        if (!provinceId || loadingRef.current) 
            return [];

        try {
            loadingRef.current = true;
            setLoading(true);
            const res = await getWards(pageNumber, 100, provinceId);
            const items: Ward[] = res?.data?.items || [];
            const total = res?.data?.totalPage || 1;
            setData((prev) => {
                if (reset) 
                    return items;

                const newItems = items.filter(
                    (item) => !prev.some((p) => p.id === item.id)
                );

                return [...prev, ...newItems];
            });
            setTotalPage(total);
            setPage(pageNumber);
            return items;
        } finally {
            loadingRef.current = false;
            setLoading(false);
        }
    };

    const fetchUntilFound = async () => {
        if (!provinceId) {
            setData([]);
            setPage(1);
            setTotalPage(1);
            return;
        }

        setData([]);
        setPage(1);
        setTotalPage(1);

        let currentPage = 1;
        let finalTotalPage = 1;
        let found = false;

        while (true) {
            const res = await getWards(currentPage, 100, provinceId);
            const items: Ward[] = res?.data?.items || [];
            finalTotalPage = res?.data?.totalPage || 1;

            setData((prev) => {
                const base = currentPage === 1 ? [] : prev;
                const merged = [...base, ...items];

                return merged.filter((item, index, self) =>index === self.findIndex((x) => x.id === item.id));
            });

            setPage(currentPage);
            setTotalPage(finalTotalPage);
            const checkName = items.some((item) => normalizeText(item.name) === normalizeText(targetWardName))
            if (targetWardName && checkName) {
                found = true;
                break;
            }
            if (!targetWardName) {
                break;
            }

            if (currentPage >= finalTotalPage) {
                break;
            }
            currentPage += 1;
        }
        return found;
    };

    useEffect(() => {
        if (!provinceId) {
            setData([]);
            setPage(1);
            setTotalPage(1);
            return;
        }
        fetchUntilFound();
    }, [provinceId, targetWardName]);

    const loadMore = () => {
        if (loadingRef.current) 
            return;
        if (page >= totalPage) 
            return;
        fetchData(page + 1);
    };

    return {
        wards: data,
        loadMore,
        loading,
        page,
        totalPage,
    };
};