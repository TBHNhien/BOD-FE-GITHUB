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
import { useAppWebView } from '@/hook/useAppWebView';
import { Button } from '../ui/button';
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { blogMockData } from '@/views/News/data';
import { blogMockDataNutrition } from '@/views/Nutrition/data';

interface Props {
    bannerImage: string
    bannerTitle: string
    bannerTime: string
    bannerRole: string
    children: ReactNode
    categoryType?: 'news' | 'nutrition'
}

const NewsContainer = (props: Props) => {
    const {
        bannerImage,
        bannerTitle,
        bannerTime,
        bannerRole, 
        children,
        categoryType,
    } = props;
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const { isAppWebView } = useAppWebView();
    const router = useRouter();
    const searchParams = useSearchParams();
    const locale = useLocale();
    const currentQuery = searchParams.toString();

    const relatedData = categoryType === 'news' 
        ? blogMockData.slice(0, 5) 
        : blogMockDataNutrition.slice(1, 6);

    const buildItemHref = (slug: string) => {
        const folder = categoryType === 'news' ? 'news' : 'nutrition';
        const pathname = `/${locale}/${folder}/${slug}`;
        return currentQuery ? `${pathname}?${currentQuery}` : pathname;
    };

    useEffect(() => {
        const categoryName = categoryType === 'news' ? "Tin tức" : "Dinh dưỡng";
        setCrumb({
            name: categoryName,
            pathname: categoryType === 'news' ? `/${locale}/news` : `/${locale}/nutrition`,
        })
    }, [setCrumb, categoryType, locale]);

    const handleBackToList = () => {
        sessionStorage.setItem('news_list_back_loading', '1');
        const basePath = categoryType === 'news' ? 'news' : 'nutrition';
        const listUrl = `/${locale}/${basePath}${currentQuery ? `?${currentQuery}` : ''}`;
        router.push(listUrl);
    };        
    return (
        <div className={`bg-[#FFF8F5] w-full pb-3 flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}>
            {/* <div className='container-page py-3'>
                <Breadcrumb />
            </div> */}
            <BannerNews 
                image={bannerImage}
                title={bannerTitle}
                time={bannerTime}
                role={bannerRole}
                categoryType={categoryType}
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
                            {relatedData.map((item) => (
                                <Link
                                    href={buildItemHref(item.slug)}
                                    className='p-4 border border-[#E5E5E5] cursor-pointer flex gap-2 rounded-[8px] transition-transform duration-200 hover:scale-[1.02]'
                                    key={item.id}
                                >
                                    <div>
                                        <Image 
                                            src={item.image}
                                            alt='img-related'
                                            width={110}
                                            height={73}
                                            className='rounded-[8px]'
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
                                </Link>
                            ))}
                        </div>
                        <Link 
                            href={`/${locale}/${categoryType === 'news' ? 'news' : 'nutrition'}${currentQuery ? `?${currentQuery}` : ''}`}
                            className='px-4 pb-4 gap-2 font-medium text-[#EB5E25] flex justify-end hover:opacity-85'
                        >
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
            <Button
                className='w-[225px] md:hidden bg-[#F5F5F5] shadow-xs ml-4 px-2 py-4 flex gap-2 rounded-[8px] hover:bg-[#F5F5F5]'
                onClick={handleBackToList}
            >
                <Image 
                src={appImages.iconBack}
                alt='icon-back'
                width={16}
                height={16}
                />
                <p className='text-sm font-medium text-[#171717]'>Quay về danh sách bài viết</p>
            </Button>            
        </div>
    )
}

export default NewsContainer