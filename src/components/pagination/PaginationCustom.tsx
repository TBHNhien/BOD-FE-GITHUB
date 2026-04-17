'use client';

import { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";





interface PaginationCustomProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PaginationCustom = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationCustomProps) => {
  const visiblePages = useMemo(() => {
    const current = currentPage;
    const total = totalPages;
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);

    const pages: (number | string)[] = [];
    pages.push(1);

    if (current - 2 > 2) {
      pages.push('ellipsis');
    }

    const start = Math.max(2, current - 2);
    const end = Math.min(total - 1, current + 2);

    for (let i = start; i <= end; i++) {
      if (i > 1 && i < total) {
        pages.push(i);
      }
    }

    if (current + 2 < total - 1) {
      pages.push('ellipsis');
    }

    pages.push(total);
    return pages;
  }, [currentPage, totalPages]);

  if (totalPages <= 1) return null;

  return (
    <div className="mt-1 w-full">
      <div className="flex w-full items-center md:justify-end justify-center gap-2 md:gap-3">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-9 w-9 items-center justify-center rounded-[8px] text-[#0A0A0A] transition-colors duration-200 enabled:hover:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:text-[#D4D4D4]"
        >
          <ChevronLeft size={18} />
        </button>

        {visiblePages.map((page, index) => {
          if (page === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="flex h-9 min-w-9 items-center justify-center px-1 text-lg leading-none text-[#0A0A0A]"
              >
                ...
              </span>
            )
          }

          const isActive = page === currentPage
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page as number)}
              className={`flex h-9 min-w-9 items-center justify-center rounded-[8px] border px-3 text-sm font-medium leading-none text-[#0A0A0A] transition-colors duration-200 ${
                isActive
                  ? 'border-[#EB5E25]'
                  : 'border-transparent hover:bg-[#F5F5F5]'
              }`}
            >
              {page}
            </button>
          )
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-9 w-9 items-center justify-center rounded-[8px] text-[#262626] transition-colors duration-200 enabled:hover:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:text-[#D4D4D4]"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}

export default PaginationCustom;