'use client'

import * as React from 'react'
import { DayPicker } from 'react-day-picker'

import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function CustomHeader({ displayMonth }: { displayMonth: Date }) {
  const month = displayMonth.toLocaleDateString('en-US', { month: 'long' })
  const year = displayMonth.getFullYear()
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-grow justify-between">
        <span className="rounded-md bg-green-b1 px-1.5 pt-1 text-left text-sm font-semibold text-black-2a">
          {month}
        </span>
        <span className="rounded-md  px-1.5 pt-1 text-right text-sm font-semibold text-black-2a">
          {year}
        </span>
      </div>
    </div>
  )
}

function ScheduleCalendar({
  className,
  classNames,
  showOutsideDays = true,
  onDayClick,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      onDayClick={onDayClick}
      fixedWeeks={true}
      hideNavigation
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        month_caption: 'flex justify-between pt-1 relative items-center',
        caption_label:
          'text-sm bg-green-b1 px-1.5 rounded-md pt-1 font-medium text-black-2a font-semibold',
        month_grid: 'w-full border-collapse space-y-1',
        weekdays: 'flex',
        weekday: 'rounded-md w-9 font-normal text-[0.8rem]',
        week: 'flex w-full mt-2',
        day: 'h-9 w-9 text-center text-sm p-0 relative first:aria-selected:rounded-l-md last:aria-selected:rounded-r-md focus-within:relative focus-within:z-20',
        day_button: cn(
          buttonVariants({ variant: 'ghost' }),
          'p-1 rounded-full h-6 w-6 pt-1.5 font-normal aria-selected:opacity-100'
        ),
        range_start: 'day-range-start rounded-l-md',
        range_end: 'day-range-end rounded-r-md',
        selected:
          '[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary',
        today: '[&>button]:bg-accent [&>button]:text-accent-foreground',
        outside:
          'day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground',
        disabled: 'text-muted-foreground opacity-50',
        range_middle:
          'aria-selected:bg-accent aria-selected:text-accent-foreground',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        MonthCaption: ({ calendarMonth }) => (
          <CustomHeader displayMonth={calendarMonth.date} />
        ),
      }}
      modifiersClassNames={{
        alert: '[&>button]:bg-[#F76B05] [&>button]:text-white',
        completed: '[&>button]:bg-green-69',
        notCompleted: '[&>button]:bg-gray-c6 [&>button]:text-white',
        planned: '[&>button]:bg-green-7f [&>button]:text-white',
      }}
      {...props}
    />
  )
}
ScheduleCalendar.displayName = 'ScheduleCalendar'

export { ScheduleCalendar }
