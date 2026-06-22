'use client'

import PlayVideo from '@/components/video/PlayVideo'
import VideoCard, { VideoCardRef } from '@/components/video/VideoCard'
import { appImages, appVideo } from '@/constants/appInfo'
import { motion, useInView, useScroll, useTransform, Variants } from "framer-motion"
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRef, useState } from 'react'

const ID_CENTER = "center"
const ID_LEFT   = "left"
const ID_RIGHT  = "right"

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
    const [activePopupId, setActivePopupId] = useState<string | null>(null)
    const [activeMobileId, setActiveMobileId] = useState<string | null>(null)

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-100px" })
    const t = useTranslations("about")
    const centerVideoRef = useRef<VideoCardRef>(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 1.5]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    const handleDesktopPlay = (ytId: string) => {
        centerVideoRef.current?.pause()
        setActivePopupId(ytId)
    }
    const handlePopupClose = () => {
        setActivePopupId(null)
        centerVideoRef.current?.play()
    }

    const handleMobilePlay = (cardId: string) => {
        if (cardId === ID_CENTER) {
            setActiveMobileId(ID_CENTER)
        } else {
            centerVideoRef.current?.pause()
            setActiveMobileId(cardId)
        }
    }

    const centerAutoPlay = inView && !activePopupId && activeMobileId !== ID_LEFT && activeMobileId !== ID_RIGHT

    return (
        <>
            <div ref={ref} className="w-full p-4 md:p-20 relative overflow-hidden flex justify-center items-center ">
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
                    className="relative w-full h-full mx-auto flex items-center justify-center flex-col gap-4 md:flex-row md:gap-2 xl:gap-4"
                >
                    <motion.div variants={cardVariants} className="relative z-20 flex md:hidden w-full justify-center md:justify-end md:items-center">
                        <VideoCard
                            ref={centerVideoRef}
                            title={t("intro_mbf")}
                            isCenter
                            autoPlay={centerAutoPlay}
                            videoSrc={appVideo.tvcVideo}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-10 w-full flex justify-center md:justify-end md:items-center">
                        <VideoCard
                            title={t("construction_journey")}
                            image={appImages.TvcLeft.src}
                            videoId="nCenyHEF6ZY"
                            isPlayingMobile={activeMobileId === ID_LEFT}
                            onMobilePlay={() => handleMobilePlay(ID_LEFT)}
                            onPlay={handleDesktopPlay}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-20 hidden md:block">
                        <VideoCard
                            ref={centerVideoRef}
                            title={t("intro_mbf")}
                            isCenter
                            autoPlay={centerAutoPlay}
                            videoSrc={appVideo.tvcVideo}
                            onPlay={handleDesktopPlay}
                        />
                    </motion.div>

                    <motion.div variants={cardVariants} className="relative z-10 w-full flex justify-center md:items-center">
                        <VideoCard
                            title={t("pinky_egg")}
                            image={appImages.TvcRight.src}
                            videoId="PyxncrlXHm8"
                            isPlayingMobile={activeMobileId === ID_RIGHT}
                            onMobilePlay={() => handleMobilePlay(ID_RIGHT)}
                            onPlay={handleDesktopPlay}
                        />
                    </motion.div>
                </motion.div>
            </div>
            <PlayVideo
                openVideo={!!activePopupId}
                videoSrc={activePopupId}
                onClose={handlePopupClose}
            />
        </>
    )
}

export default Discover