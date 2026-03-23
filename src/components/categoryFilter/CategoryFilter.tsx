"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useGetApiCategoryQuery } from "@/services/category";
import { useState, useEffect } from "react";
import CustomCheckbox from "../checkbox/CustomCheckbox";

export default function CategoryFilter() {
  const { data: response } = useGetApiCategoryQuery();
  const [selected, setSelected] = useState<number | null>(null);

  const categories = response?.data?.items || [];

  useEffect(() => {
    if (categories.length && selected === null) {
      setSelected(categories[0].id);
    }
  }, [categories, selected]);

  const handleSelect = (id: number) => {
    setSelected(id);
  };

  if (!categories.length) return null;

  return (
    <div className="w-full flex flex-col gap-4 p-4 bg-white rounded-[8px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
      
      <h3 className="text-[16px] font-semibold text-[#0A0A0A]">Danh mục</h3>

      <div className="flex flex-col gap-4">
        {categories.map((category: any) => {
          const checked = selected === category.id;

          return (
            <label className="flex items-center gap-3 cursor-pointer">
                <CustomCheckbox
                    checked={selected === category.id}
                    onCheckedChange={() => handleSelect(category.id)}
                />

                <span className="text-[15px] text-[#262626]">
                    {category.name}
                </span>
            </label>
          );
        })}
      </div>

    </div>
  );
}