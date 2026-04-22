'use client';
import { appVideo } from '@/constants/appInfo';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react'

interface Props {
    openVideo: boolean
    videoSrc: string | null
    onClose: () => void;
}

const PlayVideo = ({ openVideo, videoSrc, onClose }: Props) => {
    const lastVideoId = useRef<string | null>(null)
    if (videoSrc) lastVideoId.current = videoSrc
    useEffect(() => {
        const html = document.documentElement;
    
        if (openVideo) {
            html.style.overflow = 'hidden';
        }
        return () => {
            html.style.overflow = '';
        };
    }, [openVideo]);
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);
    const currentId = videoSrc ?? lastVideoId.current

    return (
        <AnimatePresence>
            {openVideo && currentId && (
                <motion.div
                    className="fixed inset-0 z-[999] flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    onClick={onClose}
                >
                    <button 
                        className="absolute top-6 right-6 z-[1000] text-white hover:scale-110 transition-transform"
                        onClick={onClose}
                    >
                        <X size={32} strokeWidth={2.5} />
                    </button>
                    <motion.div
                        className="relative w-[min(900px,90vw)] aspect-video"
                        initial={{ scale: 0.8, y: 40, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.8, y: 40, opacity: 0 }}
                        transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1] 
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <iframe
                            className="absolute inset-0 w-full h-full rounded-xl"
                            src={`https://www.youtube.com/embed/${currentId}?autoplay=1&rel=0&modestbranding=1`}
                            allow="autoplay; encrypted-media; fullscreen"
                            allowFullScreen
                            title="Video popup"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default PlayVideo