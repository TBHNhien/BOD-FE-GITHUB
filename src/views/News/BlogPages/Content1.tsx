'use client';
import Breadcrumb from '@/components/layout/breadcrumb';
import BannerNews from '@/components/news/components/BannerNews';
import { appImages } from '@/constants/appInfo';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect } from 'react'
import { News_Mocks } from '../data';
import NewsContainer from '@/components/news/NewsContainer';

const Content1 = () => {
    return (
        <NewsContainer
            bannerImage={appImages.newsBanner.src}
            bannerTitle='VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại MEBI FARM'
            bannerTime='Tháng 8 27, 2025'
            bannerRole='Admin'
        >
            <div className='h-[500px]'>

            </div>
        </NewsContainer>
    )
}

export default Content1