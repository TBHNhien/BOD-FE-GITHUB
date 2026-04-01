'use client'

import PlayVideo from '@/components/video/PlayVideo'
import VideoCard from '@/components/video/VideoCard'
import { appImages, appVideo } from '@/constants/appInfo'
import { motion, useInView, useScroll, useTransform, Variants } from "framer-motion"
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRef, useState } from 'react'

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
    const [videoSrc, setVideoSrc] = useState<string | null>(null)
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-100px" })
    const t = useTranslations("about")
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1.5]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    return (
        <>
            <div ref={ref} className="w-full p-4 lg:p-20 relative overflow-hidden flex justify-center items-center ">

                <motion.div
                    style={{ scale, opacity }}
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
                    className="relative w-full h-full mx-auto flex items-center justify-center flex-col gap-4 lg:flex-row lg:gap-2 xl:gap-4"
                >
                    <motion.div variants={cardVariants} className="relative z-20 block lg:hidden">
                        <VideoCard
                            title={t("intro_mbf")}
                            isCenter
                            autoPlay={inView && !videoSrc}
                            video={appVideo.tvcVideo}
                            onPlay={(src) => setVideoSrc(src)}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-10 w-full lg:flex lg:justify-end lg:items-center">
                        <VideoCard
                            title={t("construction_journey")}
                            image={appImages.TvcLeft.src}
                            video={appVideo.tvcVideo}
                            onPlay={(src) => setVideoSrc(src)}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-20 hidden lg:block">
                        <VideoCard
                            title={t("intro_mbf")}
                            isCenter
                            autoPlay={inView && !videoSrc}
                            video={appVideo.tvcVideo}
                            onPlay={(src) => setVideoSrc(src)}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-10 w-full lg:flex lg:items-center">
                        <VideoCard
                            title={t("pinky_egg")}
                            image={appImages.TvcRight.src}
                            video={appVideo.tvcVideo}
                            onPlay={(src) => setVideoSrc(src)}
                        />
                    </motion.div>
                </motion.div>
            </div>
            <PlayVideo
                openVideo={!!videoSrc}
                videoSrc={videoSrc}
                onClose={() => setVideoSrc(null)}
            />
        </>
    )
}

export default Discover
