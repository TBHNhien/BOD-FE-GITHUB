"use client";
import Breadcrumb from '@/components/layout/breadcrumb';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { ChevronDown } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BackToTop from '@/components/common/BackToTop';
import { TabId, TABS } from './constant';

const Privacy = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const [activeTab, setActiveTab] = useState<TabId>('privacy');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const currentTabName = TABS.find((t) => t.id === activeTab)?.label || "Chính sách bảo mật";
        setCrumb({
            name: currentTabName,
            pathname: '#',
        });
    }, [activeTab, setCrumb]);

    const ActiveComponent = TABS.find((t) => t.id === activeTab)?.Component;

    return (
        <div className='bg-[#FFF8F5] w-full py-3 min-h-screen'>
            <div className='container-page py-3 flex flex-col gap-4'>
                <Breadcrumb />
                <div className='flex flex-col md:flex-row max-w-[1022px] mx-auto gap-4 w-full items-start'>
                    <div className='w-full md:max-w-[256px] bg-[#FFFFFF] shadow-sm rounded-[8px] overflow-hidden border border-[#E5E5E5]/60 shrink-0'>
                        <div
                            onClick={() => setIsOpen(!isOpen)}
                            className='py-3 px-4 bg-white border-b border-[#E5E5E5] flex items-center justify-between cursor-pointer md:cursor-default select-none'
                        >
                            <h2 className='text-base font-bold text-[#0A0A0A]'>Chính sách điều khoản</h2>
                            <ChevronDown className={`md:hidden h-4 w-4 text-[#0A0A0A] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </div>
                        <motion.div
                            initial={false}
                            animate={isOpen ? "open" : "closed"}
                            variants={{
                                open: { height: "auto", opacity: 1 },
                                closed: { height: 0, opacity: 0 }
                            }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="overflow-hidden md:!h-auto md:!opacity-100 shrink-0 w-full"
                        >
                            <div className="flex flex-col p-4 gap-1 md:gap-3">
                                {TABS.map((tab) => {
                                    const isActive = activeTab === tab.id;
                                    return (
                                        <div
                                            key={tab.id}
                                            onClick={() => {
                                                setActiveTab(tab.id);
                                            }}
                                            className={`relative h-[44px] cursor-pointer text-base transition-all duration-200 flex flex-col justify-center items-start select-none ${isActive
                                                ? 'text-[#EB5E25] font-bold'
                                                : 'text-[#000000E0] hover:text-[#EB5E25] hover:bg-[#FFF8F5]/80'
                                                }`}
                                        >
                                            <span>{tab.label}</span>
                                            <div className={`absolute bottom-0 left-0 h-[2px] bg-[#EB5E25] transition-all duration-300 ease-in-out ${isActive ? 'w-full' : 'w-0'}`} />
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className='flex-1 w-full min-w-0'
                        >
                            <ActiveComponent />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
            <BackToTop />
        </div>
    );
};

export default Privacy;