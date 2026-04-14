"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { useGetApiCategoryQuery } from "@/services/category";
import CustomCheckbox from "../checkbox/CustomCheckbox";

interface CategoryItem {
  id: number;
  name: string;
  slug: string;
}

interface Props {
  open: boolean;
  selectedSlugs?: string[];
  onClose: () => void;
  onApply: (slugs: string[], names: string[]) => void;
}

const ALL_CATEGORY: CategoryItem = {
  id: 0,
  name: "Tất cả sản phẩm",
  slug: "tat-ca",
};

export default function MobileCategoryFilterSheet(props: Props) {
  const { open, selectedSlugs = ["tat-ca"], onClose, onApply } = props;
  const { data: response } = useGetApiCategoryQuery();

  const categories = useMemo(() => {
    const dataCategories: CategoryItem[] = response?.data?.items ?? [];
    return [ALL_CATEGORY, ...dataCategories];
  }, [response]);

  const [tempSlugs, setTempSlugs] = useState<string[]>(selectedSlugs);

  useEffect(() => {
    if (open) {
      setTempSlugs(selectedSlugs);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open, selectedSlugs]);

  const handleReset = () => {
    setTempSlugs(["tat-ca"]);
  };

  const handleToggleCategory = (category: CategoryItem) => {
    if (category.slug === "tat-ca") {
      setTempSlugs(["tat-ca"]);
      return;
    }

    const nextSet = new Set(tempSlugs.filter((item) => item !== "tat-ca"));
    if (nextSet.has(category.slug)) {
      nextSet.delete(category.slug);
    } else {
      nextSet.add(category.slug);
    }

    const nextSlugs = Array.from(nextSet);
    setTempSlugs(nextSlugs.length > 0 ? nextSlugs : ["tat-ca"]);
  };

  const handleApply = () => {
    const normalizedSlugs =
      tempSlugs.length === 0 || tempSlugs.includes("tat-ca") ? ["tat-ca"] : tempSlugs;
    const nameLookup = new Map(categories.map((item) => [item.slug, item.name]));
    const normalizedNames = normalizedSlugs.map((slug) => nameLookup.get(slug) ?? slug);

    onApply(normalizedSlugs, normalizedNames);
    onClose();
  };

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="fixed inset-x-0 bottom-0 z-[100]">
        <div
          className="
            w-full rounded-t-[20px] bg-white
            shadow-[0_-10px_30px_rgba(0,0,0,0.12)]
            animate-[sheetUp_0.35s_cubic-bezier(0.22,1,0.36,1)]
          "
        >
          <div className="mx-auto mt-2 h-1.5 w-12 rounded-full bg-[#D4D4D4]" />

          <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-4">
            <h3 className="text-[20px] font-bold text-[#A3A3A3]">Bộ lọc</h3>
            <button
              type="button"
              onClick={onClose}
              className="text-[#BDBDBD] transition hover:text-[#737373]"
            >
              <X size={22} />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto px-4 py-5">
            <h4 className="mb-4 text-[24px] font-bold text-[#111827]">Danh mục</h4>

            <div className="flex flex-col gap-4">
              {categories.map((category) => {
                const checked =
                  category.slug === "tat-ca"
                    ? tempSlugs.includes("tat-ca") || tempSlugs.length === 0
                    : tempSlugs.includes(category.slug);

                return (
                  <div
                    key={category.slug}
                    className="flex cursor-pointer items-start gap-3"
                  >
                    <div className="shrink-0 pt-[1px]">
                      <CustomCheckbox
                        checked={checked}
                        onCheckedChange={() => handleToggleCategory(category)}
                      />
                    </div>

                    <span
                      className="flex-1 break-words text-[16px] font-medium leading-[24px] text-[#262626]"
                      role="button"
                      tabIndex={0}
                      onClick={() => handleToggleCategory(category)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          handleToggleCategory(category);
                        }
                      }}
                    >
                      {category.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4 border-t border-[#E5E5E5] px-4 py-4">
            <button
              type="button"
              onClick={handleReset}
              className="h-[44px] flex-1 rounded-[10px] border border-[#F3A68A] bg-white text-[18px] font-medium text-[#F3A68A] transition"
            >
              Đặt lại
            </button>

            <button
              type="button"
              onClick={handleApply}
              className="h-[44px] flex-1 rounded-[10px] bg-[#EB5E25] text-[18px] font-medium text-white transition hover:bg-[#d9531f]"
            >
              Áp dụng
            </button>
          </div>
        </div>
      </div>
    </>
  );
}