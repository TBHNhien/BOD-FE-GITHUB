import { RECURRING_ORDER_META, RECURRING_ORDER_STEPS, RecurringOrderEnum } from '@/constants/order'


interface RecurringOrdersTimeLineProps {
  status: RecurringOrderEnum
}

const DESKTOP_EDGE_OFFSET = 8
const MOBILE_LINE_HEIGHT = 56

const RecurringOrdersTimeLine = ({ status }: RecurringOrdersTimeLineProps) => {
  const currentStepIndex = RECURRING_ORDER_STEPS.indexOf(status)
  const totalSteps = RECURRING_ORDER_STEPS.length

  const activeWidth =
    currentStepIndex <= 0
      ? '0%'
      : `calc((100% - ${DESKTOP_EDGE_OFFSET * 2}%) * ${currentStepIndex / (totalSteps - 1)})`

  return (
    <div className="w-full bg-white">
      <div className="block md:hidden">
        <div className="flex flex-col">
          {RECURRING_ORDER_STEPS.map((step, index) => {
            const isActive = index <= currentStepIndex
            const isCurrent = index === currentStepIndex
            const isLast = index === RECURRING_ORDER_STEPS.length - 1
            const Icon = RECURRING_ORDER_META[step].icon

            return (
              <div key={step} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 bg-white ${
                      isActive
                        ? 'border-[#EB5E25] text-[#EB5E25]'
                        : 'border-[#D4D4D8] text-[#A1A1AA]'
                    }`}
                  >
                    <Icon size={24} />
                  </div>

                  {!isLast && (
                    <div
                      className={`w-[2px] ${
                        index < currentStepIndex
                          ? 'bg-[#EB5E25]'
                          : 'bg-[#D4D4D8]'
                      }`}
                      style={{ minHeight: MOBILE_LINE_HEIGHT }}
                    />
                  )}
                </div>

                <div
                  className={`flex flex-1 flex-col pt-1 ${!isLast ? 'min-h-[104px]' : ''}`}
                >
                  <p
                    className={`text-sm ${
                      isCurrent
                        ? 'font-medium text-[#0A0A0A]'
                        : 'text-[#737373]'
                    }`}
                  >
                    {RECURRING_ORDER_META[step].label}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="hidden md:block">
        <div className="relative w-full">
          <div
            className="absolute top-6 h-[2px] bg-[#D4D4D8] -translate-y-1/2"
            style={{
              left: '24px',
              right: '24px',
            }}
          />
          <div
            className="absolute top-6 h-[2px] bg-[#EB5E25] -translate-y-1/2 transition-all duration-300"
            style={{
              left: '24px',
              width: `calc((100% - 48px) * ${currentStepIndex / (totalSteps - 1)})`,
            }}
          />

          <div className="relative h-[85px] w-full">
            {RECURRING_ORDER_STEPS.map((step, index) => {
              const isActive = index <= currentStepIndex
              const isCurrent = index === currentStepIndex
              const isFirst = index === 0
              const isLast = index === totalSteps - 1
              const Icon = RECURRING_ORDER_META[step].icon
              const progress = index / (totalSteps - 1)
              const centerPos = `calc(24px + (100% - 48px) * ${progress})`

              return (
                <div
                  key={step}
                  className={`absolute flex flex-col ${
                    isFirst ? 'items-start' : isLast ? 'items-end' : 'items-center'
                  }`}
                  style={{
                    left: isFirst ? '0' : isLast ? 'auto' : centerPos,
                    right: isLast ? '0' : 'auto',
                    transform: isFirst || isLast ? 'none' : 'translateX(-50%)',
                    width: '140px',
                  }}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white relative z-10 cursor-pointer ${
                      isActive
                        ? 'border-[#EB5E25] text-[#EB5E25]'
                        : 'border-[#D4D4D8] text-[#A1A1AA]'
                    }`}
                  >
                    <Icon size={24} />
                  </div>

                  <p
                    className={`mt-2 text-sm 2xl:text-base ${
                      isFirst ? 'text-left' : isLast ? 'text-right' : 'text-center'
                    } ${
                      isCurrent
                        ? 'font-medium text-[#0A0A0A]'
                        : 'text-[#737373]'
                    }`}
                  >
                    {RECURRING_ORDER_META[step].label}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RecurringOrdersTimeLine