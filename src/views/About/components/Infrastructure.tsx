'use client';
import { appImages, appVideo } from '@/constants/appInfo';
import { InfrastructureData } from '@/constants/data';
import Image from 'next/image';
import React from 'react'
import { motion, Variants } from "framer-motion"

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2
    }
  }
}

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
    filter: "blur(6px)"
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] 
    }
  }
}

const Infrastructure = () => {
    return (
        <div
            className='w-full relative h-[1080px] border border-red-500 overflow-hidden flex items-center justify-center'
        >
            <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
                style={{ objectPosition: "center bottom" }}
            >
                <source src={appVideo.SkyVideo} type="video/mp4" />
            </video>

            <div className='w-[800px] absolute bottom-0 right-0'>
                <Image 
                    src={appImages.infrastructure}
                    alt='infrastructure'
                />
            </div>
            <div className='w-full absolute z-10 gap-3 max-w-[95%] xl1300:max-w-[1400px] flex h-[868px]'>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-[70%] h-full grid grid-cols-2 gap-4"
                >
                    {InfrastructureData.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariants}
                            className="flex flex-col items-center text-center min-h-[252px] self-start p-6 gap-2 rounded-[16px] border border-[#FDB78C] bg-white/30 backdrop-blur-[40px]"
                        >
                            <Image
                                src={item.image}
                                alt=""
                                width={80}
                                height={80}
                            />

                            <h3 className="text-[#EB5E25] font-bold !m-0 text-xl">
                                {item.title}
                            </h3>

                            <p className="text-[#0F172A] font-normal text-sm xl1300:text-base">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
                <div className='w-[30%] relative h-full'>
                    <div className="absolute -top-20 -right-20">
                        <img
                            src={appImages.sun.src}
                            alt="sun"
                            className="w-[408px] h-[408px] animate-spin-slow"
                        />
                    </div>
                    <div className='absolute top-0 right-0 w-[248px] h-[208px] border-b-[8px] border-[#FF4A00]'>
                        <h3 className='font-bold text-[64px] text-right text-[#FF743B]'>Cơ Sở</h3>
                        <h3 className='font-bold text-[64px] text-right text-[#FF5814]'>Hạ Tầng</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Infrastructure