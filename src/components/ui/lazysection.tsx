'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'

interface LazySectionProps {
    children: ReactNode
    placeholderHeight?: number
    rootMargin?: string
    className?: string
}

const LazySection = (props: LazySectionProps) => {
    const { children, placeholderHeight = 600, rootMargin = '300px', className = '' } = props;
    const ref = useRef<HTMLDivElement | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;

        if(!el)
            return;

        const handleForceRender = () => {
            setIsVisible(true);
        };

        window.addEventListener('render-sections', handleForceRender);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if(entry.isIntersecting){
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            {rootMargin}
        )
        observer.observe(el)
        return () => observer.disconnect();
    }, [rootMargin])

    return (
        <div className={className} ref={ref}>
            {isVisible ? children : <div style={{ minHeight: placeholderHeight }}/>}
        </div>
    )
}

export default LazySection