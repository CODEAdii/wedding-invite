import { useEffect, useState } from 'react'

export const WEDDING_TARGET = new Date('2027-02-22T10:00:00+05:30').getTime()

export const pad = (n) => String(n).padStart(2, '0')

export function getRemaining() {
  const diff = Math.max(0, WEDDING_TARGET - Date.now())
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function useCountdown() {
  const [time, setTime] = useState(getRemaining)
  useEffect(() => {
    const id = setInterval(() => setTime(getRemaining()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}
