'use client'
import { appImages, appVideo } from "@/constants/appInfo"
import Image from "next/image"
interface Props {
    title: string
    isCenter?: boolean
    image?: string
    autoPlay?: boolean
    video: string
    onPlay?: (video: string) => void
}

const VideoCard = (props: Props) => {
    const {
        title,
        isCenter = false,
        image = appImages.BannerTVC,
        autoPlay = false,
        video,
        onPlay
    } = props

    const showAutoVideo = isCenter && autoPlay

    return (
        <div
            className={`rounded-[8px] overflow-hidden shadow-md border-2 border-[#FF4900] lg:border-0 ${
                isCenter
                    ? "lg:w-[450px] xl:w-[600px]"
                    : "w-full lg:w-[280px] xl:w-[400px]"
            }`}
        >
            <div
                className="bg-gradient-to-r text-[20px] leading-7 p-4 from-[#FF804D] to-[#FF4900] text-white font-bold flex items-center justify-center uppercase"
            >
                {title}
            </div>

            <div className={`relative ${isCenter ? 'lg:aspect-[600/332.5]' : 'aspect-[400/235]'}`}>
                {showAutoVideo ? (
                    <video
                        src={appVideo.tvcVideo}
                        autoPlay
                        muted
                        loop
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <>
                        <Image
                            src={image}
                            alt={title}
                            priority
                            quality={isCenter ? 65 : 40}
                            fill
                            className="object-cover"
                        />

                        <div className="absolute inset-0 flex items-center justify-center" onClick={() => onPlay?.(video)}>
                            <div
                                className="w-[80px] h-[80px] cursor-pointer flex items-center justify-center"
                            >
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
}

export default VideoCard