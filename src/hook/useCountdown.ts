'use client'

import { useEffect, useState } from 'react'

interface UseCountdownReturn {
  minutes: number
  seconds: number
  isExpired: boolean
  timeLeft: number
}

export function useCountdown(
  durationSeconds: number = 600
): UseCountdownReturn {
  const [timeLeft, setTimeLeft] = useState(durationSeconds)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }

        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return {
    minutes: Math.floor(timeLeft / 60),
    seconds: timeLeft % 60,
    isExpired: timeLeft <= 0,
    timeLeft,
  }
}
