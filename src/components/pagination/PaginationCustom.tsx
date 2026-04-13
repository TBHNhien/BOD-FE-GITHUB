'use client'

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo } from "react";

interface PaginationCustomProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const PaginationCustom = ({ currentPage, totalPages, onPageChange }: PaginationCustomProps) => {

  const visiblePages = useMemo(() => {
    const current = currentPage;
    const total = totalPages;
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    if (current <= 3) return [1, 2, 3, 'ellipsis', total];
    if (current >= total - 2) return [1, 'ellipsis', total - 2, total - 1, total];
    return [1, 'ellipsis', current, 'ellipsis', total];
  }, [currentPage, totalPages]);

  if (totalPages <= 1) return null;

  return (
    <div className="mt-1 w-full">
      <div className="flex w-full items-center justify-end gap-2 md:gap-3">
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
              <span key={`ellipsis-${index}`} className="flex h-9 min-w-9 items-center justify-center px-1 text-lg leading-none text-[#0A0A0A]">
                ...
              </span>
            );
          }

          const isActive = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page as number)}
              className={`flex h-9 min-w-9 items-center justify-center rounded-[8px] border px-3 text-sm text-[#0A0A0A] font-medium leading-none transition-colors duration-200 ${
                isActive ? 'border-[#EB5E25]' : 'border-transparent hover:bg-[#F5F5F5]'
              }`}
            >
              {page}
            </button>
          );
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
  );
};

export default PaginationCustom;