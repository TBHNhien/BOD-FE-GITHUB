'use client';
import NewsContainer from '@/components/news/NewsContainer';
import { appImages } from '@/constants/appInfo';
import React from 'react'

const Content2 = () => {
    return (
        <NewsContainer
            bannerImage={appImages.newsBanner.src}
            bannerTitle='Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới'
            bannerTime='Tháng 8 27, 2025'
            bannerRole='Admin'
        >
            <div className=''>
                
            </div>
        </NewsContainer>
    )
}

export default Content2