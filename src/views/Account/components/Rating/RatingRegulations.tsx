'use client'
import { appImages } from '@/constants/appInfo'
import { RootState } from '@/redux/store/store'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import RatingTabs, { TabKeyRating } from './compoents/RatingTab'
import { AnimatePresence, motion } from 'framer-motion'
import { getRankBackground, getTabByRankName, getTabRankName, getRankBackgroundLabel } from './helper/rating'
import { Button } from '@/components/ui/button'
import { ChevronRight, Gift } from 'lucide-react'
import ScoreRange from '@/components/ui/score-range'
import { User } from '@/interface/auth'
import { formatDate, getRankLabel } from '@/lib/helper'
import RankTabContent from './compoents/RankTabContent'
import authenticationapi from '@/actions/auth'
import { Rank } from './types'
import { showCustomToast } from '@/components/toast/CustomToast'

const RatingRegulations = () => {
    const [rankData, setRankData] = useState<Rank[] | null>(null);
    const user:User = useSelector((state: RootState) => state.auth.user);    
    const currentRank = user?.rank?.currentRank;
    const nextRank = user?.rank?.nextRank;
    const currentPoint = user?.rank?.point ?? 0;
    const nextRankRequiredPoint = nextRank?.requiredPoint ?? currentPoint;
    const pointToLevelup = user?.rank?.pointToLevelup ?? 0;
    const freePoint = user?.rank?.freePoint ?? 0;
    const accumulationPoint = user?.rank?.accumulationPoint ?? 0;
    const point = user?.rank?.point ?? 0;
    const downRankDate = user?.rank?.downRankDate;

    const progressMax = nextRank ? nextRankRequiredPoint : Math.max(currentPoint, 1);
    const progressValue = currentPoint;

    const isHighestRank = !nextRank;
    const [activeTab, setActiveTab] = useState<TabKeyRating>('sliver');

    const currentRankName = user?.rank?.currentRank?.name;

    useEffect(() => {
        setActiveTab(getTabByRankName(currentRankName));
    }, [currentRankName]);

    const handleTabChange = (tab: TabKeyRating) => {
        setActiveTab(tab);
    
    };

    useEffect(() => {
        const fetchRankData = async () => {
            try {
                const rankRes = await authenticationapi.getRanks();
                setRankData(rankRes.data);
            } catch (error) {
                showCustomToast({
                    message: error.message || 'Có lỗi xảy ra khi lấy dữ liệu xếp hạng',
                    type: 'error',
                })
            }
        };
        fetchRankData();
    }, [])

    const activeRankData = rankData?.find((rank) => rank.name === getTabRankName(activeTab));
    const rankBackground = getRankBackground(currentRankName);
    return (
        <div className='flex flex-col'>
            <div className='w-full p-4 border-b-[#E5E5E5] border-b'>
                <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
                    Quy chế xếp hạng
                </h2>
            </div>
            <div className='pt-4 px-4'>
                <div className='rounded-full w-fit flex gap-1 items-center justify-center py-2 px-4 border border-[#FBBF24] bg-[#FEF3C7]'>
                    <span className='text-base font-bold text-[#D97706]'>{accumulationPoint}</span>
                    <Image 
                        src={appImages.lllustrations}
                        alt='lllustrations'
                        width={24}
                        height={24}
                    />
                </div>
            </div>  
            <div className='p-4 flex flex-col'>
                <div 
                    className='w-full h-[246px] p-4 rounded-[8px] bg-cover bg-center bg-no-repeat'
                    style={{ backgroundImage: `url(${rankBackground.src})` }}
                >
                    <div className='w-full flex flex-col'>
                        <h3 className='text-lg font-bold text-[#FFFFFF]'>{user?.fullName}</h3>
                        <div
                            className="inline-flex mt-1 w-fit shrink-0 rounded-full p-[1px]"
                            style={{
                                background: "linear-gradient(to right, #475569 0%, #FFFFFF 100%)",
                                boxShadow:
                                "0px 2px 4px -2px rgba(0,0,0,0.1), 0px 4px 6px 0px rgba(0,0,0,0.1)",
                            }}
                        >
                            <div
                                className="inline-flex items-center gap-2 rounded-full px-4 py-2"
                                style={getRankBackgroundLabel(currentRankName)}
                            >
                                <Image
                                    src={appImages.logoSilver}
                                    alt={currentRank?.name || "rank"}
                                    width={20}
                                    height={20}
                                />
                                <span className="text-xs font-normal leading-none text-white">
                                    {getRankLabel(currentRank?.name)}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className='w-full h-[118px] mt-5 flex flex-col py-4 justify-between bg-white rounded-[8px] shadow-sm'>
                        <h3 className='text-[#0A0A0A] text-sm font-normal px-4'>
                            {isHighestRank ? "Bạn đã đạt hạng cao nhất" : `Tích thêm ${pointToLevelup}  để thăng hạng`}
                        </h3>
                        <div className='px-4 my-2'>
                            <ScoreRange value={progressValue} max={progressMax} />
                        </div>
                        <p className='text-[#737373] text-xs px-4 font-normal'>{accumulationPoint} điểm sẽ hết hạn vào ngày {formatDate(downRankDate)}</p>
                        {/* <Button
                            className='flex bg-transparent hover:bg-transparent !py-0 justify-end'
                        >
                            <p className='text-[#EB5E25]'>Xem ưu đãi</p>
                            <ChevronRight stroke='#EB5E25' className='ml-2'/>
                        </Button> */}
                    </div>
                </div>
                <p className='text-sm font-normal mt-3 text-[#737373]'>Thứ hạng sẽ được cập nhật lại sau: <span className='font-bold'>{formatDate(downRankDate)}</span></p>
                <div className='pt-6 border-b border-b-[#E5E5E5]'/>
            </div>
            <div className='flex flex-col gap-3 px-4 pb-4'>
                <h3 className='text-base font-bold text-[#0A0A0A]'>Ưu đãi theo quyền hạng</h3>
                <Image 
                    src={appImages.posterRank}
                    alt='poster'
                />
            </div> 
            <div className='px-4'>
                <div className='w-full'>
                    <RatingTabs activeTab={activeTab} onChange={handleTabChange}/>
                    <div className="w-full my-4 overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 16, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: "auto" }}
                                exit={{ opacity: 0, y: -16, height: 0 }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                className="w-full rounded-[8px] overflow-hidden"
                            >
                                <RankTabContent 
                                    privileges={activeRankData?.privileges || ""}
                                    upgradeConditions={activeRankData?.upgradeConditions || ""}
                                />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RatingRegulations