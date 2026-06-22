'use client';
import Image from 'next/image';
import { appImages } from '@/constants/appInfo';

export const PLATFORM_ICONS = {
    facebook: <Image 
        src={appImages.iconFacebook.src} 
        alt="facebook" 
        width={24} 
        height={24} 
    />,
    youtube: <Image 
        src={appImages.iconYoutube.src} 
        alt="youtube" 
        width={24} 
        height={24} 
    />,
    instagram: <Image 
        src={appImages.iconInstagram.src} 
        alt="instagram" 
        width={24} 
        height={24} 
    />,
    // x: <Image 
    //     src={appImages.iconXsocial.src} 
    //     alt="x" 
    //     width={24} 
    //     height={24} 
    // />,
    tiktok: <Image 
        src={appImages.iconTiktok.src} 
        alt="tiktok" 
        width={24}
        height={24}
    />,
    // other: <Image 
    //     src={appImages.iconGlobe.src} 
    //     alt="other" 
    //     width={24} 
    //     height={24} 
    // />,
};
