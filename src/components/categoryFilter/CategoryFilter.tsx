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
  selectedSlug?: string;
  onChangeCategory?: (slug: string, name: string) => void;
}

const ALL_CATEGORY: CategoryItem = {
  id: 0,
  name: "Tất cả",
  slug: "tat-ca",
};

export default function CategoryFilter(props: Props) {
  const { 
    selectedSlug = "tat-ca", 
    onChangeCategory 
  } = props;
  const { data: response } = useGetApiCategoryQuery();

  const categories = useMemo(() => {
    const dataCategories: CategoryItem[] = response?.data?.items ?? [];
    return [ALL_CATEGORY, ...dataCategories];
  }, [response]);

  if (!categories.length) 
    return null;

  return (
    <div className="w-full rounded-[8px] bg-white p-5 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
      <h3 className="text-base font-bold text-[#0A0A0A]">Danh mục</h3>

      <div className="mt-6 flex flex-col gap-6">
        {categories.map((category) => {
          const checked = selectedSlug === category.slug;

          return (
            <label
              key={category.slug}
              className="flex items-start gap-2 cursor-pointer"
              onClick={() => onChangeCategory?.(category.slug, category.name)}
            >
              <div className="shrink-0">
                <CustomCheckbox
                  checked={checked}
                  onCheckedChange={() => onChangeCategory?.(category.slug, category.name)}
                />
              </div>

              <span className="flex-1 text-sm leading-[16px] text-[#262626] break-words font-medium">
                {category.name}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}