'use client'
import { appImages, appVideo } from "@/constants/appInfo"
import Image from "next/image"
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react"
interface Props {
    title: string
    isCenter?: boolean
    image?: string
    autoPlay?: boolean
    videoId?: string
    videoSrc?: string
    isPlayingMobile?: boolean
    onMobilePlay?: (videoId: string) => void
    onPlay?: (videoId: string) => void
}

export interface VideoCardRef {
    pause: () => void
    play: () => void
}

const VideoCard = forwardRef<VideoCardRef, Props>((props, ref) => {
    const {
        title,
        isCenter = false,
        image = appImages.BannerTVC,
        autoPlay = false,
        videoId = null,
        videoSrc,
        isPlayingMobile = false,
        onMobilePlay,
        onPlay,
    } = props

    const iframeRef = useRef<HTMLIFrameElement>(null)
    const localVideoRef = useRef<HTMLVideoElement>(null)

    const postCommand = (func: string) => {
        iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ event: "command", func, args: [] }),
            "*"
        )
    }

    useImperativeHandle(ref, () => ({
        pause: () => videoSrc ? localVideoRef.current?.pause() : postCommand("pauseVideo"),
        play:  () => videoSrc ? localVideoRef.current?.play()  : postCommand("playVideo"),
    }))

    useEffect(() => {
        if (!isCenter || !videoSrc) return
        if (autoPlay) localVideoRef.current?.play()
        else localVideoRef.current?.pause()
    }, [autoPlay, isCenter, videoSrc])

    const handleSideCardClick = () => {
        if (window.innerWidth < 1024) {
            onMobilePlay?.(videoId)
        } else {
            onPlay?.(videoId)
        }
    }

    if (isCenter) {
        return (
            <div className="rounded-[8px] overflow-hidden w-[450px] lg:w-[450px] xl:w-[600px]">
                <div className="bg-gradient-to-r text-[20px] leading-7 p-4 from-[#FF804D] to-[#FF4900] text-white font-bold flex items-center justify-center uppercase">
                    {title}
                </div>
                <div className="relative aspect-[400/235] lg:aspect-[600/332.5]">
                    {videoSrc ? (
                        <video
                            ref={localVideoRef}
                            src={videoSrc}
                            autoPlay={autoPlay}
                            muted
                            loop
                            controls
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    ) : (
                        <iframe
                            ref={iframeRef}
                            className="absolute inset-0 w-full h-full"
                            src={`https://www.youtube.com/embed/${videoId}?autoplay=${autoPlay ? 1 : 0}&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&enablejsapi=1`}
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                            title={title}
                        />
                    )}
                </div>
            </div>
        )
    }

    return (
        <div className="rounded-[8px] overflow-hidden w-full xs:w-[450px] md:w-[300px] xl:w-[400px]">
            <div className="bg-gradient-to-r text-[20px] leading-7 p-4 from-[#FF804D] to-[#FF4900] text-white font-bold flex items-center justify-center uppercase">
                {title}
            </div>
            <div className="relative aspect-[400/235] bg-white">
                {isPlayingMobile ? (
                    <iframe
                        className="absolute inset-0 w-full h-full"
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                        allow="autoplay; encrypted-media; fullscreen"
                        allowFullScreen
                        title={title}
                    />
                ) : (
                    <>
                        <Image
                            src={image}
                            alt={title}
                            priority
                            quality={isCenter ? 65 : 10}
                            fill
                            className="object-cover"
                        />
                        <div
                            className="absolute inset-0 flex items-center justify-center cursor-pointer"
                            onClick={handleSideCardClick}
                        >
                            <div className="w-[80px] h-[80px] flex items-center justify-center">
                                <Image
                                    src={appImages.iconPlay}
                                    alt="icon-play"
                                    width={80}
                                    height={80}
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
})

VideoCard.displayName = "VideoCard"
export default VideoCard