"use client";

import { useGetApiCategoryQuery } from "@/services/category";
import { useState } from "react";
import CustomCheckbox from "../checkbox/CustomCheckbox";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { appImages } from "@/constants/appInfo";
import { Icons } from "../icons";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface FilterModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function FilterModal({ open, onOpenChange }: FilterModalProps) {
    const { data: response } = useGetApiCategoryQuery();
    const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
    const [openSections, setOpenSections] = useState({
        category: true,
    });

    const categories = response?.data?.items || [];

    const handleCategorySelect = (id: number) => {
        setSelectedCategories((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const handleApply = () => {
        onOpenChange(false);
    };

    const toggleSection = (section: keyof typeof openSections) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/40 z-40"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => onOpenChange(false)}
                    />

                    <motion.div
                        className="fixed inset-0 z-50 flex"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    >
                        <div className="w-full h-full sm:w-[400px] sm:max-w-[400px] bg-white flex flex-col sm:ml-auto">
                            <div className="py-3 px-4 border-b border-gray-200 flex flex-row items-center justify-center shrink-0 relative">
                                <button onClick={() => onOpenChange(false)} className="absolute left-4">
                                    <Image src={appImages.chevronRight} alt="back" width={20} height={20} className="rotate-180" />
                                </button>
                                <h2 className="text-lg font-semibold text-black">Bộ lọc</h2>
                            </div>

                            <div className="flex-1 overflow-y-auto custom-scrollbar">


                                <Collapsible
                                    open={openSections.category}
                                    onOpenChange={() => toggleSection("category")}
                                >
                                    <CollapsibleTrigger className="w-full px-4 py-3 flex items-center justify-between border-b border-[#E5E5E5] hover:bg-gray-50">
                                        <span className="text-[16px] font-bold text-[#0A0A0A]">Danh mục</span>
                                        <Icons.chevronDown
                                            className={`w-4 h-4 text-[#737373] transition-transform ${openSections.category ? "rotate-180" : ""
                                                }`}
                                        />
                                    </CollapsibleTrigger>
                                    <CollapsibleContent className="px-4 py-4">
                                        <div className="flex flex-col gap-3">
                                            {categories.map((category: any) => (
                                                <label
                                                    key={category.id}
                                                    className="flex items-center gap-3 cursor-pointer"
                                                >
                                                    <CustomCheckbox
                                                        checked={selectedCategories.includes(category.id)}
                                                        onCheckedChange={() => handleCategorySelect(category.id)}
                                                    />
                                                    <span className="text-sm text-[#0A0A0A] font-medium flex-1">
                                                        {category.name}
                                                    </span>
                                                </label>
                                            ))}
                                        </div>
                                    </CollapsibleContent>
                                </Collapsible>
                            </div>

                            <div className="p-4 border-t border-[#E5E5E5] shrink-0">
                                <button
                                    onClick={handleApply}
                                    className="w-full h-12 rounded-lg bg-[#EB5E25] text-white font-medium text-sm"
                                >
                                    Xem kết quả
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}