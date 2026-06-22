"use client"
import { AffiliateInfo } from '@/interface/auth'
import CollaboratorDetails from './CollaboratorDetails'

interface CollaboratorInformationSectionProps {
  affiliateInfo: AffiliateInfo | null
}

const CollaboratorInformationSection = ({ affiliateInfo }: CollaboratorInformationSectionProps) => {
  return (
    <div className='flex w-full flex-col gap-6'>
      <CollaboratorDetails affiliateInfo={affiliateInfo} />
    </div>
  )
}

export default CollaboratorInformationSection