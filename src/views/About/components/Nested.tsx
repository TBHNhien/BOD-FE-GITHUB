'use client';
import { appImages } from '@/constants/appInfo';
import React from 'react'

const Nested = () => {
    return (
        <div 
            className='w-full h-[1015px] bg-center bg-cover'
            style={{
                backgroundImage: `url(${appImages.backgroundNested.src})`,
            }}
        >

        </div>
    )
}

export default Nested