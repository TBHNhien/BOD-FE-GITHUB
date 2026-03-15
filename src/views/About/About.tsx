'use client'
import React, { useRef } from 'react'
import BannerHero from './components/BannerHero'
import Discover from './components/Discover'
import Infrastructure from './components/Infrastructure'

const About = () => {
    const discoverRef = useRef<HTMLDivElement | null>(null)

    const smoothScroll = (target: HTMLElement, duration = 1200) => {
        const start = window.scrollY
        const end = target.getBoundingClientRect().top + window.scrollY
        const distance = end - start
        const startTime = performance.now()

        const easeInOut = (t: number) => t < 0.5
            ? 2 * t * t
            : 1 - Math.pow(-2 * t + 2, 2) / 2

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const ease = easeInOut(progress)
            window.scrollTo(0, start + distance * ease)

            if (progress < 1) {
                requestAnimationFrame(animate)
            }
        }
        requestAnimationFrame(animate)
    }

    const scrollToDiscover = () => {
        if (discoverRef.current) {
        smoothScroll(discoverRef.current, 1600) 
        }
    }
    return (
        <main className='w-full flex flex-col'>
            <section
                id='banner-hero'
            >
                <BannerHero 
                    scrollToDiscover={scrollToDiscover}
                />
            </section>
            <section
                id='video'
                ref={discoverRef}
            >
                <Discover />
            </section>
            <section
                className='w-full h-[900px] border border-amber-700'
                id='khoi-nguon-cua-giac-mo'
            >

            </section>
            <section
                className='w-full h-[1008px] border border-yellow-500'
                id='he-thong-thu-gom-va-dong-goi-trung'
            >

            </section>
            <section
                id='co-so-ha-tang'
            >
                <Infrastructure />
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