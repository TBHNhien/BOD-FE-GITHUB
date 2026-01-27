'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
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
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        caption: 'flex justify-between pt-1 relative items-center',
        caption_label:
          'text-sm bg-green-b1 px-1.5 rounded-md pt-1 font-medium text-black-2a font-semibold',
        nav: 'space-x-1 flex items-center',
        nav_button: cn(
          buttonVariants({ variant: 'outline' }),
          'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100'
        ),
        nav_button_previous: 'absolute left-1',
        nav_button_next: 'absolute right-1',
        table: 'w-full border-collapse space-y-1',
        head_row: 'flex',
        head_cell: 'rounded-md w-9 font-normal text-[0.8rem]',
        row: 'flex w-full mt-2',
        cell: 'h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
        day: cn(
          buttonVariants({ variant: 'ghost' }),
          'p-1 rounded-full h-6 w-6 pt-1.5 font-normal aria-selected:opacity-100'
        ),
        day_range_end: 'day-range-end',
        day_selected:
          'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
        day_today: 'bg-accent text-accent-foreground',
        day_outside:
          'day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground',
        day_disabled: 'text-muted-foreground opacity-50',
        day_range_middle:
          'aria-selected:bg-accent aria-selected:text-accent-foreground',
        day_hidden: 'invisible',
        ...classNames,
      }}
      components={{
        IconLeft: () => <ChevronLeft className="h-8 w-8" />,
        IconRight: () => <ChevronRight className="h-8 w-8" />,
        Caption: ({ displayMonth }) => (
          <CustomHeader displayMonth={displayMonth} />
        ),
      }}
      modifiersClassNames={{
        alert: 'bg-[#F76B05] text-white',
        completed: 'bg-green-69',
        notCompleted: 'bg-gray-c6 text-white',
        planned: 'bg-green-7f text-white',
      }}
      {...props}
    />
  )
}
ScheduleCalendar.displayName = 'ScheduleCalendar'

export { ScheduleCalendar }
