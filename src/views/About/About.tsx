'use client'
import React, { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import BannerHero from './components/BannerHero'
import LazySection from '@/components/ui/lazysection'
import { useSearchParams } from 'next/navigation'
import { scrollToId } from '@/lib/utils'

const Discover = dynamic(() => import('./components/Discover'), { ssr: false })
const OriginOfDream = dynamic(() => import('./components/OriginOfDream'), { ssr: false })
const ProductionProcess = dynamic(() => import('./components/ProductionProcess'), { ssr: false })
const Infrastructure = dynamic(() => import('./components/Infrastructure'), { ssr: false })
const BreedingProcess = dynamic(() => import('./components/BreedingProcess'), { ssr: false })
const MebiEgg = dynamic(() => import('./components/MebiEgg'), { ssr: false })
const PartnerMebiFarm = dynamic(() => import('./components/Partner'), { ssr: false })
const ScaleFarm = dynamic(() => import('./components/ScaleFarm'), { ssr: false })

const About = () => {
    const searchParams = useSearchParams();
    const section = searchParams.get('section');
    const discoverRef = useRef<HTMLDivElement | null>(null)
    const smoothScroll = (target: HTMLElement, duration = 1200) => {
        const start = window.scrollY
        const end = target.getBoundingClientRect().top + window.scrollY
        const distance = end - start
        const startTime = performance.now()

        const easeInOut = (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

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

    useEffect(() => {
        if (section) {
            const timer = setTimeout(() => {
                scrollToId(section);
            }, 300); 
            
            return () => clearTimeout(timer);
        }
    }, [section]);

    return (
        <main className='w-full flex flex-col'>
            <section id='banner-hero'>
                <BannerHero scrollToDiscover={scrollToDiscover} />
            </section>

            <section id='video' ref={discoverRef}>
                <LazySection placeholderHeight={700} rootMargin="400px">
                    <Discover />
                </LazySection>
            </section>

            <section id='khoi-nguon-cua-giac-mo'>
                <LazySection placeholderHeight={900} rootMargin="400px">
                    <OriginOfDream />
                </LazySection>
            </section>

            <section id='quy-mo-trang-trai'>
                <LazySection placeholderHeight={320} rootMargin="400px">
                    <ScaleFarm />
                </LazySection>
            </section>

            <section id='he-thong-thu-gom-va-dong-goi-trung'>
                <LazySection placeholderHeight={800} rootMargin="400px">
                    <ProductionProcess />
                </LazySection>
            </section>

            <section id='co-so-ha-tang'>
                <LazySection placeholderHeight={800} rootMargin="400px">
                    <Infrastructure />
                </LazySection>
            </section>

            <section id='quy-trinh-chan-nuoi'>
                <LazySection placeholderHeight={800} rootMargin="400px">
                    <BreedingProcess />
                </LazySection>
            </section>

            <section id='san-pham-trung-mebi-egg-5'>
                <LazySection placeholderHeight={1200} rootMargin="400px">
                    <MebiEgg />
                </LazySection>
            </section>

            <section id='partner-mebifarm'>
                <LazySection placeholderHeight={600} rootMargin="400px">
                    <PartnerMebiFarm />
                </LazySection>
            </section>
        </main>
    )
}

export default About