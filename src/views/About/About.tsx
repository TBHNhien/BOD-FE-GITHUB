'use client'
import { useTranslations } from 'next-intl'
import React from 'react'

const About = () => {
    const t = useTranslations("about")
    return (
        <main className='w-full flex flex-col'>
            <section
                className='w-full h-[1080px] border border-blue-500'
                id='banner-hero'
            >
                
            </section>
            <section
                className='w-full h-[675px] border border-red-500'
                id='video'
            >

            </section>
            <section
                className='w-full h-[900px] border border-amber-700'
                id='khoi-nguon-cua-giac-mo'
            >

            </section>
            <section
                className='w-full h-[11157px] border border-yellow-500'
                id='he-thong-thu-gom-va-dong-goi-trung'
            >

            </section>
            <section
                className='w-full h-[1080px] border border-orange-500'
                id='co-so-ha-tang'
            >

            </section>
            <section
                className='w-full h-[821px] border border-green-500'
                id='quy-trinh-chan-nuoi'
            >

            </section>
        </main>
    )
}

export default About