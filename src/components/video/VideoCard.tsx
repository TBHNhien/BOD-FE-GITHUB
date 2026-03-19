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
                    ? "lg:w-[450px] lg:h-[300px] xl:w-[600px] xl:h-[397.5px]"
                    : "w-full lg:w-[280px] lg:h-[200px] xl:w-[400px] xl:h-[285px]"
            }`}
        >
            <div
                className="bg-gradient-to-r from-[#FF804D] to-[#FF4900] text-white font-bold flex items-center justify-center"
                style={{
                    height: isCenter ? "65px" : "50px",
                    fontSize: isCenter ? "28px" : "18px"
                }}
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
                            fill
                            className="object-cover"
                        />

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div
                                className="rounded-full hover:opacity-85 w-[80px] h-[80px] bg-[#FF804D]/70 cursor-pointer backdrop-blur-sm flex items-center justify-center"
                                onClick={() => onPlay?.(video)}
                            >
                                <Image
                                    src={appImages.iconPlay}
                                    alt="icon-play"
                                    width={25}
                                    height={28.87}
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