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
            className={`rounded-[8px] overflow-hidden shadow-md ${
                isCenter
                    ? "md:w-[800px] md:h-[515px]"
                    : "w-full md:w-[400px] border-2 border-white"
            }`}
        >
            <div
                className="bg-gradient-to-r from-[#FF804D] to-[#FF4900] text-white font-bold flex items-center justify-center"
                style={{
                    height: "65px",
                    fontSize: isCenter ? "28px" : "20px"
                }}
            >
                {title}
            </div>

            <div className={`relative ${isCenter ? 'aspect-[800/450]' : 'aspect-[345/195]'}`}>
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