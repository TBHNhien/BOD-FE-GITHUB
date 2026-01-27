'use client'

import React, { createContext, ReactNode, useContext, useState } from 'react'

interface ScheduleCreateContextProps {
  isCreating: boolean
  setIsCreating: (value: boolean) => void
  defautDay: Date | null
  setDefautDay: (value: Date | null) => void
}

const ScheduleCreateContext = createContext<
  ScheduleCreateContextProps | undefined
>(undefined)

export const ScheduleCreateProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isCreating, setIsCreating] = useState<boolean>(false)
  const [defautDay, setDefautDay] = useState<Date>(null)

  return (
    <ScheduleCreateContext.Provider
      value={{ isCreating, setIsCreating, defautDay, setDefautDay }}
    >
      {children}
    </ScheduleCreateContext.Provider>
  )
}

export const useScheduleCreateContext = () => {
  const context = useContext(ScheduleCreateContext)
  if (!context) {
    throw new Error(
      'useScheduleCreateContext must be used within a ScheduleCreateProvider'
    )
  }
  return context
}
