import { getProvinces } from "@/actions/common";
import { useEffect, useRef, useState } from "react";

type Province = {
  id: number;
  name: string;
  nameEn: string;
  code: string;
};

export const useProvinces = () => {
  const [data, setData] = useState<Province[]>([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const didInit = useRef(false);

  const fetchData = async (pageNumber: number) => {
    if (loading) return;

    try {
      setLoading(true);
      const res = await getProvinces(pageNumber, 100);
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
      setLoading(false);
    }
  };

  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    fetchData(1);
  }, []);

  const loadMore = () => {
    if (loading) return;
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