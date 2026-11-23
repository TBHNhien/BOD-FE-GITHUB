"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

interface UseInfiniteScrollOptions {
  /** Khung cuộn chứa danh sách; bỏ trống thì quan sát theo cả trang. */
  rootRef?: RefObject<HTMLElement | null>;
  enabled: boolean;
  onLoadMore: () => void;
  /** Bắt đầu tải trước khi chạm đáy để người dùng không phải chờ. */
  rootMargin?: string;
}

/**
 * Cuộn vô hạn bằng `IntersectionObserver`: gắn ref trả về vào một phần tử "mốc" đặt cuối danh sách,
 * mốc xuất hiện trong khung nhìn thì gọi `onLoadMore`.
 *
 * Đặt `key` của mốc theo số dòng đã tải: sau mỗi lần tải thêm, mốc mới được quan sát lại,
 * nên nếu danh sách vẫn chưa lấp đầy khung thì trang kế tiếp tiếp tục được tải.
 */
export const useInfiniteScroll = ({
  rootRef,
  enabled,
  onLoadMore,
  rootMargin = "160px",
}: UseInfiniteScrollOptions) => {
  const loadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    loadMoreRef.current = onLoadMore;
  });

  return useCallback(
    (node: HTMLElement | null) => {
      if (!node || !enabled) return undefined;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) loadMoreRef.current();
        },
        { root: rootRef?.current ?? null, rootMargin },
      );
      observer.observe(node);
      return () => observer.disconnect();
    },
    [enabled, rootMargin, rootRef],
  );
};
