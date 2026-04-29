'use client'

import React, { useCallback, useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import { useSearchParams } from 'next/navigation'

import BannerHero from './components/BannerHero'
import LazySection from '@/components/ui/lazysection'
import { scrollToId } from '@/lib/utils'

const loadDiscover = () => import('./components/Discover')
const loadOriginOfDream = () => import('./components/OriginOfDream')
const loadProductionProcess = () => import('./components/ProductionProcess')
const loadInfrastructure = () => import('./components/Infrastructure')
const loadBreedingProcess = () => import('./components/BreedingProcess')
const loadMebiEgg = () => import('./components/MebiEgg')
const loadPartnerMebiFarm = () => import('./components/Partner')
const loadScaleFarm = () => import('./components/ScaleFarm')

const Discover = dynamic(loadDiscover, { ssr: false })
const OriginOfDream = dynamic(loadOriginOfDream, { ssr: false })
const ProductionProcess = dynamic(loadProductionProcess, { ssr: false })
const Infrastructure = dynamic(loadInfrastructure, { ssr: false })
const BreedingProcess = dynamic(loadBreedingProcess, { ssr: false })
const MebiEgg = dynamic(loadMebiEgg, { ssr: false })
const PartnerMebiFarm = dynamic(loadPartnerMebiFarm, { ssr: false })
const ScaleFarm = dynamic(loadScaleFarm, { ssr: false })

export default function About() {
    const searchParams = useSearchParams()
    const section = searchParams.get('section')

    const discoverRef = useRef<HTMLDivElement | null>(null)

    const smoothScroll = useCallback((target: HTMLElement, duration = 1200) => {
        const start = window.scrollY
        const end = target.getBoundingClientRect().top + window.scrollY
        const distance = end - start
        const startTime = performance.now()

        const easeInOut = (t: number) =>t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

        let animationFrameId = 0

        const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const ease = easeInOut(progress)

            window.scrollTo(0, start + distance * ease)

            if (progress < 1) {
                animationFrameId = requestAnimationFrame(animate)
            }
        }

        animationFrameId = requestAnimationFrame(animate)

        return () => cancelAnimationFrame(animationFrameId)
    }, [])

    const scrollToDiscover = useCallback(() => {
        if (!discoverRef.current) return

        smoothScroll(discoverRef.current, 1600)
    }, [smoothScroll])

    useEffect(() => {
        const preloadSections = () => {
            void loadOriginOfDream()
            void loadScaleFarm()
            void loadProductionProcess()
            void loadInfrastructure()
            void loadBreedingProcess()
            void loadMebiEgg()
            void loadPartnerMebiFarm()
        }

        const win = window as Window & {
            requestIdleCallback?: (
                callback: IdleRequestCallback,
                options?: IdleRequestOptions
            ) => number
            cancelIdleCallback?: (id: number) => void
        }

        if (win.requestIdleCallback && win.cancelIdleCallback) {
            const idleId = win.requestIdleCallback(preloadSections, {
                timeout: 2000,
            })

            return () => win.cancelIdleCallback?.(idleId)
        }
        const timer = window.setTimeout(preloadSections, 1000)
        return () => window.clearTimeout(timer)
    }, [])

    useEffect(() => {
        if (!section) 
            return

        window.dispatchEvent(new Event('render-sections'))

        const timer = window.setTimeout(() => {
            scrollToId(section)
        }, 500)

        return () => window.clearTimeout(timer)
    }, [section])

    return (
        <main className="w-full flex flex-col">
            <section id="banner-hero">
                <BannerHero scrollToDiscover={scrollToDiscover} />
            </section>

            <section id="video" ref={discoverRef}>
                <LazySection placeholderHeight={700} rootMargin="1000px 0px" eager>
                    <Discover />
                </LazySection>
            </section>

            <section id="khoi-nguon-cua-giac-mo">
                <LazySection placeholderHeight={900} rootMargin="1000px 0px" eager>
                    <OriginOfDream />
                </LazySection>
            </section>

            <section id="quy-mo-trang-trai">
                <LazySection placeholderHeight={320} rootMargin="1000px 0px">
                    <ScaleFarm />
                </LazySection>
            </section>

            <section id="he-thong-thu-gom-va-dong-goi-trung">
                <LazySection placeholderHeight={800} rootMargin="1000px 0px">
                    <ProductionProcess />
                </LazySection>
            </section>

            <section id="co-so-ha-tang">
                <LazySection placeholderHeight={800} rootMargin="1000px 0px">
                    <Infrastructure />
                </LazySection>
            </section>

            <section id="quy-trinh-chan-nuoi">
                <LazySection placeholderHeight={800} rootMargin="1000px 0px">
                    <BreedingProcess />
                </LazySection>
            </section>

            <section id="san-pham-trung-mebi-egg-5">
                <LazySection placeholderHeight={1200} rootMargin="1000px 0px">
                    <MebiEgg />
                </LazySection>
            </section>

            <section id="partner-mebifarm">
                <LazySection placeholderHeight={600} rootMargin="1000px 0px">
                    <PartnerMebiFarm />
                </LazySection>
            </section>
        </main>
    )
}