'use client'
import React, { useRef } from 'react'
import BannerHero from './components/BannerHero'
import Discover from './components/Discover'
import OriginOfDream from './components/OriginOfDream'
import ProductionProcess from './components/ProductionProcess'
import Infrastructure from './components/Infrastructure'
import BreedingProcess from './components/BreedingProcess'
import MebiEgg from './components/MebiEgg'
import Nested from './components/Nested'
import PartnerMebiFarm from './components/Partner'
import ScaleFarm from './components/ScaleFarm'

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
                id='khoi-nguon-cua-giac-mo'
            >
                <OriginOfDream />
            </section>
            <section
                id='quy-mo-trang-trai'
            >
                <ScaleFarm />
            </section>
            <section
                id='he-thong-thu-gom-va-dong-goi-trung'
            >
                <ProductionProcess />
            </section>
            <section
                id='co-so-ha-tang'
            >
                <Infrastructure />
            </section>
            <section
                id='quy-trinh-chan-nuoi'
            >
                <BreedingProcess />
            </section>
            <section
                id='san-pham-trung-mebi-egg-5'
            >
                <MebiEgg />
            </section>
            <section
                id='partner-mebifarm'
            >
                <PartnerMebiFarm />
            </section>
        </main>
    )
}

export default About