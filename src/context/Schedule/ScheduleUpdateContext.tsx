'use client'

import React, { createContext, ReactNode, useContext, useState } from 'react'

interface ScheduleUpdateContextProps {
  isUpdating: boolean
  setIsUpdating: (value: boolean) => void
  outingId: number | null
  setOutingId: (id: number | null) => void
}

const ScheduleUpdateContext = createContext<
  ScheduleUpdateContextProps | undefined
>(undefined)

export const ScheduleUpdateProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isUpdating, setIsUpdating] = useState<boolean>(false)
  const [outingId, setOutingId] = useState<number | null>(null)

  return (
    <ScheduleUpdateContext.Provider
      value={{ isUpdating, setIsUpdating, outingId, setOutingId }}
    >
      {children}
    </ScheduleUpdateContext.Provider>
  )
}

export const useScheduleUpdateContext = () => {
  const context = useContext(ScheduleUpdateContext)
  if (!context) {
    throw new Error(
      'useScheduleUpdateContext must be used within a ScheduleUpdateProvider'
    )
  }
  return context
}
