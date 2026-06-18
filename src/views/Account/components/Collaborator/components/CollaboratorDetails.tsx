import React from 'react'
import CollaboratorInfoForm from './CollaboratorInfoForm'
import CollaboratorStats from './CollaboratorStats'
import CollaboratorRankInfo from './CollaboratorRankInfo'
import CollaboratorProfileInfo from './CollaboratorProfileInfo'
import { AffiliateInfo } from '@/interface/auth'
import { COLLABORATOR_STATUS } from '@/constants/account.constant'

interface CollaboratorDetailsProps {
  affiliateInfo: AffiliateInfo | null
}

const CollaboratorDetails = ({ affiliateInfo }: CollaboratorDetailsProps) => {  
  
  return (
    <div className='p-4'>
      {
        affiliateInfo?.status !== COLLABORATOR_STATUS.ACTIVE && (
          <CollaboratorInfoForm data={affiliateInfo} />
        )
      }
      {
        affiliateInfo?.status === COLLABORATOR_STATUS.ACTIVE && (
          <>
            <CollaboratorStats data={affiliateInfo} />
            <CollaboratorRankInfo data={affiliateInfo} />
            <CollaboratorProfileInfo data={affiliateInfo} />
          </>
        )
      }

    </div>
  )
}

export default CollaboratorDetails