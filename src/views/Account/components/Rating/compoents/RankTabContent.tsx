import { Gift } from 'lucide-react'

interface RankTabContentProps {
  privileges?: string
  upgradeConditions?: string
}

const RankTabContent = ({
  privileges,
  upgradeConditions,
}: RankTabContentProps) => {
  return (
    <div className="flex flex-col gap-4">
      {privileges && (
        <div className="flex flex-col gap-2">
          {privileges.split('\n').map((privilege, index) => (
            <div key={index} className="flex items-start gap-4">
              <Gift size={20} className="text-[#EB5E25]" />
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {privilege}
              </p>
            </div>
          ))}
        </div>
      )}

      {upgradeConditions && (
        <div>
          <h3 className="md:text-base text-sm font-bold text-[#0A0A0A]">
            Điều kiện nâng hạng:
          </h3>
          <ul className="list-inside list-disc pl-2 text-sm leading-5 text-[#737373] md:text-base md:leading-6">
            {upgradeConditions.split('\n').map((condition, index) => (
              <li key={index} className="mt-2">
                {condition}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default RankTabContent
