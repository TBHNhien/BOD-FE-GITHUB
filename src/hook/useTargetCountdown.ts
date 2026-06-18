'use client'

import { useEffect, useState } from 'react'

export function useTargetCountdown(
  targetDate?: string | Date | number | null,
  enabled: boolean = true
): string {
  const [timeLeft, setTimeLeft] = useState('')

  useEffect(() => {
    if (!enabled || !targetDate) {
      setTimeLeft('')
      return
    }

    const calculateTimeLeft = () => {
      const targetTime = new Date(targetDate).getTime()
      if (isNaN(targetTime)) {
        setTimeLeft('')
        return
      }

      const now = new Date().getTime()
      const diff = targetTime - now

      if (diff <= 0) {
        setTimeLeft('Đã hết hạn')
        return
      }

      const totalMinutes = Math.floor(diff / (1000 * 60))
      const hours = Math.floor(totalMinutes / 60)
      const minutes = totalMinutes % 60

      if (hours > 0) {
        setTimeLeft(`(Còn ${hours} giờ ${minutes} phút)`)
      } else {
        setTimeLeft(`(Còn ${minutes} phút)`)
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 60000)

    return () => clearInterval(timer)
  }, [targetDate, enabled])

  return timeLeft
}
