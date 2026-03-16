'use client'

import PlayVideo from '@/components/video/PlayVideo'
import VideoCard from '@/components/video/VideoCard'
import { appImages } from '@/constants/appInfo'
import { motion, Variants } from "framer-motion"
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.25,
            delayChildren: 0.6
        }
    }
}

const cardVariants: Variants = {
    hidden: {
        opacity: 0,
        x: -40,
        scale: 0.95
    },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut"
        }
    }
}

const Discover = () => {
    const [openVideo, setOpenVideo] = useState(false)
    const t = useTranslations("about")
    return (
        <>
            <div className="w-full h-[675px] relative overflow-hidden flex justify-center items-center">

                <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.3, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    className="absolute"
                >
                    <div className='w-[1200px] h-[1200px]'>
                        <Image 
                            src={appImages.Ellipse} 
                            alt="ellipse" 
                            className="absolute z-0 pointer-events-none"
                        />
                    </div>
                </motion.div>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="relative h-full mx-auto flex items-center justify-center gap-6 gap-15"
                >
                    <motion.div variants={cardVariants} className="relative z-10">
                        <VideoCard 
                            title={t("construction_journey")}
                            image={appImages.TvcLeft.src}
                            onPlay={() => setOpenVideo(true)}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-20">
                        <VideoCard 
                            title={t("intro_mbf")}
                            isCenter 
                            onPlay={() => setOpenVideo(true)}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-10">
                        <VideoCard 
                            title={t("pinky_egg")}
                            image={appImages.TvcRight.src}
                            onPlay={() => setOpenVideo(true)}
                        />
                    </motion.div>
                </motion.div>
            </div>
            <PlayVideo 
                openVideo={openVideo}
                onClose={() => setOpenVideo(prev => !prev)}
            />
        </>
    )
}

export default Discover