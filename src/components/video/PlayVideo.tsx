'use client';
import { appVideo } from '@/constants/appInfo';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import React, { useEffect } from 'react'

interface Props {
    openVideo: boolean
    videoSrc: string | null
    onClose: () => void;
}

const PlayVideo = (props: Props) => {
    const { openVideo, videoSrc, onClose } = props; 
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
    return (
        <AnimatePresence>
            {openVideo && (
                <motion.div
                    className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 bg-[rgba(0,0,0,0.5)]"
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
                        className="relative w-[900px] max-w-[90vw]"
                        initial={{ scale: 0.8, y: 40, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.8, y: 40, opacity: 0 }}
                        transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1] 
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <video
                            src={videoSrc ?? ""}
                            controls
                            autoPlay
                            className="w-full rounded-xl"
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default PlayVideo