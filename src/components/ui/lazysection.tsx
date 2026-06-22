'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

interface LazySectionProps {
    children: ReactNode
    placeholderHeight?: number
    rootMargin?: string
    className?: string
    eager?: boolean
}

export default function LazySection(props: LazySectionProps) {
    const {
        children,
        placeholderHeight = 600,
        rootMargin = '800px 0px',
        className = '',
        eager = false,
    } = props;
    const ref = useRef<HTMLDivElement | null>(null)
    const [isVisible, setIsVisible] = useState(eager)

    useEffect(() => {
        if (isVisible) 
            return

        const el = ref.current
        if (!el) 
            return

        const handleForceRender = () => {
            setIsVisible(true)
        }

        window.addEventListener('render-sections', handleForceRender)

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            {
                root: null,
                rootMargin,
                threshold: 0,
            }
        )

        observer.observe(el)

        return () => {
            observer.disconnect()
            window.removeEventListener('render-sections', handleForceRender)
        }
    }, [isVisible, rootMargin])

    return (
        <div ref={ref} className={className}>
            {isVisible ? children : <div style={{ minHeight: placeholderHeight }} />}
        </div>
    )
}