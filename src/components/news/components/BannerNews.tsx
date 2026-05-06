'use client'

import Image from "next/image"
import { appImages } from "@/constants/appInfo"
import { Button } from "@/components/ui/button"
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';

interface BannerNewsProps {
  image: string
  title: string
  time: string
  role: string
  categoryType?: 'news' | 'nutrition'
}

const BannerNews = ({ image, title, time, role, categoryType }: BannerNewsProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const locale = useLocale();
    const currentQuery = searchParams.toString();

    const handleBackToList = () => {
        sessionStorage.setItem('news_list_back_loading', '1');
        const basePath = categoryType === 'news' ? 'news' : 'nutrition';
        const listUrl = `/${locale}/${basePath}${currentQuery ? `?${currentQuery}` : ''}`;
        router.push(listUrl);
    };    
    return (
        <div className="relative w-full aspect-[16/9] overflow-hidden">
            <Button
                onClick={handleBackToList}
                className='md:hidden absolute top-4 p-[10px] left-4 flex items-center justify-center z-20 rounded-full border border-[#E5E5E5] bg-white/50 hover:bg-white'
            >
                <Image 
                    src={appImages.iconBack}
                    alt='icon-back'
                    width={20}
                    height={20}
                    // className="object-cover"         
                />
            </Button>        
            <Image
                src={image}
                alt={title}
                fill
                priority
                className="object-cover"
            />
            <div className="absolute bottom-0 w-full h-[144px] bg-gradient-to-t flex flex-col items-center justify-center gap-3 px-[148px] py-3  to-transparent">
                <h1 className="text-white leading-10 text-4xl font-bold">{title}</h1>
                <div className="flex gap-2"> 
                    {/* <div className="flex items-center gap-2">
                        <Image
                        src={appImages.iconCalendar}
                        alt="time"
                        width={24}
                        height={24}
                        />
                        <span className="text-base text-white font-normal leading-6">{time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Image
                            src={appImages.iconUserWhite}
                            alt="role"
                            width={24}
                            height={24}
                        />
                        <span className="text-base text-white font-normal leading-6">{role}</span>
                    </div> */}
                </div>
            </div>
        </div>
    )
}

export default BannerNews