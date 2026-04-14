'use client'
import { appImages } from '@/constants/appInfo';
import { CommentTags } from '@/constants/data';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode, useEffect } from 'react';
import Breadcrumb from '../layout/breadcrumb';
import TagSelector from '../tag/TagSelector';
import BannerNews from './components/BannerNews';
import LeadForm from './components/LeadForm';
import { News_Mocks } from '@/views/News/data/index';

interface Props {
    bannerImage: string
    bannerTitle: string
    bannerTime: string
    bannerRole: string
    children: ReactNode
}

const NewsContainer = (props: Props) => {
    const {
        bannerImage,
        bannerTitle,
        bannerTime,
        bannerRole, 
        children
    } = props;
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: "Truyền thông, tin tức",
            pathname: '#',
        })
    }, [setCrumb])
    return (
        <div className='bg-[#FFF8F5] w-full py-3 flex flex-col'>
            <div className='container-page py-3'>
                <Breadcrumb />
            </div>
            <BannerNews 
                image={bannerImage}
                title={bannerTitle}
                time={bannerTime}
                role={bannerRole}
            />
            <div className='min-h-[100vh] container-page my-3 flex flex-col lg:flex-row gap-2 justify-center'>
                <div className='lg:max-w-[640px] min-h-[100vh] bg-white rounded-[8px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]'>
                    <div>
                        {children}
                    </div>
                    {/* <div className='min-h-[456px] flex flex-col gap-3 w-full p-4'>
                        <div className='flex gap-3'>
                            <h3 className='font-bold text-base text-[#737373]'>Chia sẻ: </h3>
                            <div className='flex gap-2'>
                                <a href="">
                                    <Image 
                                        src={appImages.facebook}
                                        alt='icon-fb'
                                        width={24}
                                        height={24}
                                    />
                                </a>
                                <a href="">
                                    <Image 
                                        src={appImages.google}
                                        alt='icon-fb'
                                        width={24}
                                        height={24}
                                    />
                                </a>
                                <a href="">
                                    <Image 
                                        src={appImages.tiktok}
                                        alt='icon-fb'
                                        width={24}
                                        height={24}
                                    />
                                </a>
                            </div>
                        </div>
                        <div className='flex gap-3 items-center'>
                            <div className='w-6 h-6 flex items-center justify-center'>
                                <Image 
                                    src={appImages.tag}
                                    alt='icon-fb'
                                />
                            </div>
                            <h3 className='font-bold text-base text-[#737373]'>Tag: </h3>
                            <TagSelector 
                                tags={CommentTags}
                                textDefault='text-[#0A0A0A]'
                            />
                        </div>
                        <div className='mt-3'>
                            <LeadForm />
                        </div>
                    </div> */}
                </div>
                <div className='lg:max-w-[400px]'>
                    <div className='bg-white w-full rounded-[8px] flex flex-col'>
                        <div className='h-[56px] w-full border-b p-4'>
                            <h2 className='text-base text-[#0A0A0A] font-bold'>Bài viết liên quan</h2>
                        </div>
                        <div className='w-full p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-3'>
                            {News_Mocks.map((item) => (
                                <div 
                                    className='p-4 border border-[#E5E5E5] cursor-pointer flex gap-2 rounded-[8px] transition-transform duration-200 hover:scale-[1.02]'
                                    key={item.id}
                                >
                                    <div>
                                        <Image 
                                            src={item.images}
                                            alt='img-related'
                                            width={110}
                                            height={73}
                                        />
                                    </div>
                                    <div className='w-[50%] pl-3    '>
                                        <p className='text-sm line-clamp-3 text-[#0A0A0A] font-bold hover:text-[#EB5E25]'>{item.title}</p>
                                    </div>
                                    <div className='w-[10%] flex items-center justify-center'>
                                        <Image 
                                            src={appImages.externalLink}
                                            alt='img-external'
                                            width={16}
                                            height={16}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link href="#" className='px-4 pb-4 gap-2 font-medium text-[#EB5E25] flex justify-end hover:opacity-85'>
                            Xem tất cả
                            <Image 
                                src={appImages.chevronRightOrange}
                                alt='icon-chevron'
                                width={16}
                                height={16}
                            />
                       </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NewsContainer