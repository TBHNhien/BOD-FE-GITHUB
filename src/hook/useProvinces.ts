import { getProvinces } from "@/actions/common";
import { useEffect, useRef, useState } from "react";

type Province = {
  id: number;
  name: string;
  nameEn: string;
  code: string;
};

export const useProvinces = (enabled = true) => {
  const [data, setData] = useState<Province[]>([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadingRef = useRef(false);
  const initializedRef = useRef(false);

  const fetchData = async (pageNumber: number) => {
    if (!enabled || loadingRef.current) return;

    try {
      loadingRef.current = true;
      setLoading(true);

      const res = await getProvinces(pageNumber, 34);
      const items = res?.data?.items || [];
      const total = res?.data?.totalPage || 1;

      setData((prev) => {
        const merged = pageNumber === 1 ? items : [...prev, ...items];

        return merged.filter(
          (item, index, self) =>
            index === self.findIndex((x) => x.id === item.id)
        );
      });

      setTotalPage(total);
      setPage(pageNumber);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!enabled) return;
    if (initializedRef.current) return;
    if (data.length > 0) return;

    initializedRef.current = true;
    fetchData(1);
  }, [enabled]);

  const loadMore = () => {
    if (!enabled) return;
    if (loadingRef.current) return;
    if (page >= totalPage) return;

    fetchData(page + 1);
  };

  return {
    provinces: data,
    loadMore,
    loading,
    page,
    totalPage,
  };
};