'use client'

import { RootState } from '@/redux/store/store'
import { useSelector } from 'react-redux'

import CollaboratorInformationSection from './components/CollaboratorInformationSection'
import CollaboratorRegisterBanner from './components/CollaboratorRegisterBanner'
import { getStatusBadge } from './helper'
import SocialPlatformsSection from './components/SocialPlatformsSection'
import { PLATFORMS } from '@/views/HomePageAffiliate/contants/platforms'
import { Loader } from '@/components/loading/loading'
import { COLLABORATOR_STATUS } from '@/constants/account.constant'

const CollaboratorPage = () => {
  const affiliateInfo = useSelector((state: RootState) => state.auth.affiliate)
  const loading = useSelector((state: RootState) => state.auth.loading)
  const statusCollaborator = affiliateInfo?.status  
  const badge = getStatusBadge(statusCollaborator)
  const socialChannels = affiliateInfo?.socialChannels
  const platforms = socialChannels
    ? PLATFORMS.map((platform) => {
        const links = socialChannels[platform.id]
        return {
          ...platform,
          links,
        }
      }).filter(
        (platform) => Array.isArray(platform.links) && platform.links.length > 0
      )
    : []

  console.log("===>>>affiliateInfo",affiliateInfo);
  console.log("===>>>platforms",platforms);
  console.log("===>>>badge", badge);

  if (loading || affiliateInfo === null) {
    return (
      <div className="flex w-full min-h-[300px] items-center justify-center">
        <Loader />
      </div>
    )
  }

  if (!statusCollaborator || statusCollaborator.toUpperCase() === COLLABORATOR_STATUS.DRAFT.toUpperCase()) {
    return <CollaboratorRegisterBanner />
  }


  return (
    <div className="flex flex-col items-center rounded-md bg-white">
      <div className="flex items-center gap-2 w-full p-4">
        <h2 className="text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
          {statusCollaborator === COLLABORATOR_STATUS.ACTIVE ? "Tổng quan" : "Thông tin CTV"}
        </h2>
        {
          statusCollaborator !== COLLABORATOR_STATUS.ACTIVE && (
            <p className={`py-1 px-2 rounded-lg text-sm ${badge.className}`}>
              {badge.text}
            </p>
          )
        }
      </div>
      <hr className="h-[1px] w-full bg-[#E5E5E5]" />
      <CollaboratorInformationSection affiliateInfo={affiliateInfo} />
      <SocialPlatformsSection platforms={platforms} />
    </div>
  )
}

export default CollaboratorPage


