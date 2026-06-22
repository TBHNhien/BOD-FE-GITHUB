"use client";

import { useGetApiCategoryQuery } from "@/services/category";
import { useMemo } from "react";
import CustomCheckbox from "../checkbox/CustomCheckbox";

interface CategoryItem {
  id: number;
  name: string;
  slug: string;
}
interface Props {
  selectedSlugs?: string[];
  onChangeCategory?: (slugs: string[], names: string[]) => void;
}

const ALL_CATEGORY: CategoryItem = {
  id: 0,
  name: "Tất cả",
  slug: "",
};

export default function CategoryFilter(props: Props) {
  const { 
    selectedSlugs = [], 
    onChangeCategory 
  } = props;
  const { data: response } = useGetApiCategoryQuery();

  const categories = useMemo(() => {
    const dataCategories: CategoryItem[] = response?.data?.items ?? [];
    return [ALL_CATEGORY, ...dataCategories];
  }, [response]);

  if (!categories.length) 
    return null;

  const selectedSet = new Set(selectedSlugs);

  const handleToggleCategory = (category: CategoryItem) => {
    if (!category.slug) {
      onChangeCategory?.([], [ALL_CATEGORY.name]);
      return;
    }

    const nextSet = new Set(selectedSlugs);
    if (nextSet.has(category.slug)) {
      nextSet.delete(category.slug);
    } else {
      nextSet.add(category.slug);
    }

    const nextSlugs = Array.from(nextSet);
    if (nextSlugs.length === 0) {
      onChangeCategory?.([], [ALL_CATEGORY.name]);
      return;
    }

    const nameLookup = new Map(categories.map((item) => [item.slug, item.name]));
    const nextNames = nextSlugs.map((slug) => nameLookup.get(slug) ?? slug);
    onChangeCategory?.(nextSlugs, nextNames);
  };

  return (
    <div className="w-full rounded-[8px] bg-white p-5 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-between">
        <h3 className="text-base leading-5 font-bold text-[#0A0A0A]">Danh mục</h3>
        {selectedSet.size > 0 && (
          <button
            onClick={() => onChangeCategory?.([], [ALL_CATEGORY.name])}
            className="text-sm font-normal text-[#EB5E25] hover:underline bg-transparent p-0"
          >
            Đặt lại
          </button>
        )}
        {selectedSet.size === 0 && (
          <span className="text-sm leading-5 font-normal text-[#EB5E25] opacity-50 cursor-not-allowed">
            Đặt lại
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-6">
        {categories.map((category) => {
          const checked =
            !category.slug
              ? selectedSet.size === 0
              : selectedSet.has(category.slug);

          return (
            <div
              key={category.slug}
              className="flex items-start gap-2 cursor-pointer"
            >
              <div className="shrink-0">
                <CustomCheckbox
                  checked={checked}
                  onCheckedChange={() => handleToggleCategory(category)}
                />
              </div>

              <span
                className="flex-1 text-sm leading-[16px] text-[#262626] break-words font-medium"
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
  );
}