import { useCallback, useEffect, useRef, useState } from "react";
import { getWards } from "@/actions/common";
interface Ward {
  id: number;
  name: string;
  nameEn: string;
  code: string;
};

const normalizeText = (value?: string | null) =>(value ?? "").trim().toLowerCase();

export const useWards = (provinceId?: number | null, searchTerm?: string, targetWardName?: string | null) => {
  const [data, setData] = useState<Ward[]>([]);
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isEmpty, setIsEmpty] = useState(false);
  const loadingRef = useRef(false);
  const requestIdRef = useRef(0);

  const resetState = useCallback(() => {
    setData([]);
    setPage(1);
    setTotalPage(1);
    setHasMore(true);
    setIsEmpty(false);
  }, []);

  const fetchData = useCallback(async ({ pageNumber, reset = false, keyword = "" }: { pageNumber: number; reset?: boolean; keyword?: string;}) => {
    if (!provinceId || loadingRef.current) 
      return [];

    const currentRequestId = ++requestIdRef.current;

    try {
      loadingRef.current = true;
      setLoading(true);

      const res = await getWards(pageNumber, 20, provinceId, keyword);
      const items: Ward[] = res?.data?.items || [];
      const total = res?.data?.totalPage || 1;

      if (currentRequestId !== requestIdRef.current) 
        return [];

      setData((prev) => {
        if (reset) 
          return items;

        const existingIds = new Set(prev.map((item) => item.id));
        return [...prev, ...items.filter((item) => !existingIds.has(item.id))];
      });

      setPage(pageNumber);
      setTotalPage(total);
      setHasMore(pageNumber < total && items.length > 0);
      setIsEmpty(reset && items.length === 0);
      return items;
    } catch (e) {
      if (currentRequestId === requestIdRef.current) {
        if (reset) setData([]);
          setTotalPage(1);
          setHasMore(false);
          setIsEmpty(true);
      }
      return [];
    } finally {
      if (currentRequestId === requestIdRef.current) {
        loadingRef.current = false;
        setLoading(false);
      }
    }
  },
    [provinceId]
  );

  const fetchUntilFound = useCallback(async () => {
    if (!provinceId || !targetWardName) 
      return;

    const currentRequestId = ++requestIdRef.current;

    try {
      loadingRef.current = true;
      setLoading(true);
      resetState();

      let currentPage = 1;
      let finalTotalPage = 1;
      let mergedData: Ward[] = [];

      while (true) {
        const res = await getWards(currentPage, 100, provinceId);
        const items: Ward[] = res?.data?.items || [];
        finalTotalPage = res?.data?.totalPage || 1;

        if (currentRequestId !== requestIdRef.current) return;

        const map = new Map<number, Ward>();
        [...mergedData, ...items].forEach((item) => {
          map.set(item.id, item);
        });
        mergedData = Array.from(map.values());

        setData(mergedData);
        setPage(currentPage);
        setTotalPage(finalTotalPage);

        const found = items.some(
          (item) => normalizeText(item.name) === normalizeText(targetWardName)
        );

        if (found || currentPage >= finalTotalPage) break;

        currentPage += 1;
      }
    } finally {
      if (currentRequestId === requestIdRef.current) {
        loadingRef.current = false;
        setLoading(false);
      }
    }
  }, [provinceId, targetWardName, resetState]);

  useEffect(() => {
    if (!provinceId) {
      requestIdRef.current += 1;
      loadingRef.current = false;
      setLoading(false);
      resetState();
      return;
    }

    const keyword = searchTerm?.trim() || "";

    if (keyword) {
      fetchData({
        pageNumber: 1,
        reset: true,
        keyword,
      });
      return;
    }

    if (targetWardName) {
      fetchUntilFound();
      return;
    }

    fetchData({
      pageNumber: 1,
      reset: true,
      keyword: "",
    });
  }, [provinceId, searchTerm, targetWardName, fetchData, fetchUntilFound, resetState]);

  const loadMore = useCallback(() => {
    const keyword = searchTerm?.trim() || "";

    if (loadingRef.current) 
      return;
    if (!provinceId) 
      return;
    if (!hasMore) 
      return;
    if (page >= totalPage) 
      return;

    fetchData({
      pageNumber: page + 1,
      reset: false,
      keyword,
    });
  }, [fetchData, page, totalPage, provinceId, searchTerm, hasMore]);

  return {
  wards: data,
  loadMore,
  loading,
  page,
  totalPage,
  hasMore,
  isEmpty,
};
};