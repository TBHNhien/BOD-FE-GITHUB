import { ReactNode } from 'react'

export default function IconAndTitle({
  title,
  subTitle,
  icon,
  actions,
}: {
  title: string
  subTitle?: string
  icon: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-end gap-3 md:gap-4">
        <div className="flex h-8 w-8 items-end justify-center xl:h-11 xl:w-11">
          {icon}
        </div>
        <h3 className="flex-1 font-acumin text-xl  leading-5 xl:text-3xl xl:leading-7">
          {title}
          {subTitle ? ' - ' : ''}
          <span className="text-green-7f">{subTitle}</span>
        </h3>
      </div>

      {actions}
    </div>
  )
}
