'use client'

import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker, type DropdownProps } from 'react-day-picker'

import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from '@/components/ui/select'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function CalendarDropdown({
  className,
  value,
  onChange,
  children,
  style,
}: DropdownProps) {
  const options = React.Children.toArray(children).filter(
    (child): child is React.ReactElement =>
      React.isValidElement(child) && child.type === 'option'
  )

  const selectedValue = value === undefined ? undefined : String(value)

  return (
    <div className={className} style={style}>
      <Select
        value={selectedValue}
        onValueChange={(v) => {
          onChange?.({
            target: { value: v },
            currentTarget: { value: v },
          } as any)
        }}
      >
        <SelectTrigger className="h-8 rounded-[10px] border-[#E5E5E5] bg-white px-2 py-1 text-sm font-medium focus:ring-[#EB5E25]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="max-h-60 rounded-[10px] [&_*::-webkit-scrollbar]:hidden [&_*]:[scrollbar-width:none]">
          {options.map((opt) => (
            <SelectItem
              key={String(opt.props.value)}
              value={String(opt.props.value)}
              className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
            >
              {opt.props.children}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  fromYear = new Date().getFullYear() - 100,
  toYear = new Date().getFullYear(),
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      captionLayout="dropdown-buttons"
      fromYear={fromYear}
      toYear={toYear}
      formatters={{
        formatMonthCaption: (month) => `Tháng ${month.getMonth() + 1}`,
        ...props.formatters,
      }}
      className={cn('p-3', className)}
      classNames={{
        vhidden: 'sr-only',
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'sr-only',
        caption_dropdowns: 'flex justify-center gap-2',
        dropdown: 'hidden',
        dropdown_month: 'min-w-[96px]',
        dropdown_year: 'min-w-[88px]',
        dropdown_icon: 'hidden',
        nav: 'space-x-1 flex items-center',
        nav_button: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-7 w-7 border-0 bg-transparent p-0 opacity-60 hover:bg-[#FFF8F5] hover:text-[#EB5E25] hover:opacity-100'
        ),
        nav_button_previous: 'absolute left-1',
        nav_button_next: 'absolute right-1',
        table: 'w-full border-collapse space-y-1',
        head_row: 'flex',
        head_cell:
          'text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]',
        row: 'flex w-full mt-2',
        cell: 'h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50  first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
        day: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-[#FFF8F5] hover:text-[#EB5E25]'
        ),
        day_range_end: 'day-range-end',
        day_selected:
          'bg-[#EB5E25] !text-white hover:bg-[#EB5E25] hover:!text-white focus:bg-[#EB5E25] focus:!text-white',
        day_today: 'border text-[#EB5E25] bg-[#FFF8F5] hover:bg-[#FFF8F5]',
        day_outside:
          'day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground',
        day_disabled: 'text-muted-foreground opacity-50',
        day_range_middle:
          'aria-selected:bg-accent aria-selected:text-accent-foreground',
        day_hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Dropdown: CalendarDropdown,
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn('h-4 w-4', className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn('h-4 w-4', className)} {...props} />
        ),
      }}
      modifiersClassNames={{
        dateBegin: 'bg-green-7f text-white',
        dateEnd: 'bg-green-7f text-white',
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'

export { Calendar }
