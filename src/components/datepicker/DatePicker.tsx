'use client'

import React, { useState } from 'react'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

export function DatePicker({
  cssClass,
  formatDate,
  selectDate,
  onChange,
}: {
  cssClass: string
  formatDate?: string
  selectDate?: Date
  onChange: (dateSelected: Date) => void
}) {
  const [date, setDate] = useState<Date>(selectDate)
  const handleDateChange = (selectedDate: Date | undefined) => {
    setDate(selectedDate)
    onChange(selectedDate)
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          className={cn(
            'border-input pl-3 text-left font-normal',
            cssClass,
            !date && 'text-muted-foreground'
          )}
        >
          {date ? format(date, formatDate ?? 'dd/MM/yyyy') : <span></span>}
          <CalendarIcon className="ml-auto h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="center">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateChange}
          initialFocus
          className=""
        />
      </PopoverContent>
    </Popover>
  )
}
