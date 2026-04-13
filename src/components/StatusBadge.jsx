import React, { useState, useEffect } from 'react'
import './StatusBadge.css'

function getStatus() {
  const now = new Date()
  const day = now.getDay() // 0=Sun,1=Mon,...6=Sat
  const h = now.getHours()
  const m = now.getMinutes()
  const totalMins = h * 60 + m

  // Open at 15:00 (180 mins from noon = 900 mins from midnight)
  const openMins = 15 * 60 // 3:00 PM

  // Mon-Fri: close at 00:30 next day (24*60+30 = 1470)
  // Sat-Sun: close at 01:00 next day (25*60 = 1500)
  // We treat past midnight as still same session if < close time

  const isWeekend = day === 0 || day === 6
  const closeMins = isWeekend ? 25 * 60 : 24 * 60 + 30 // 1:00AM or 12:30AM

  // If time is 0:00 to close (AM hours of next day)
  const isEarlyMorning = totalMins < (isWeekend ? 60 : 30)

  if (isEarlyMorning || (totalMins >= openMins && totalMins < 24 * 60)) {
    return { open: true, label: 'Open Now', closes: isWeekend ? '1:00 AM' : '12:30 AM' }
  }
  return { open: false, label: 'Closed', opens: '3:00 PM' }
}

export default function StatusBadge() {
  const [status, setStatus] = useState(getStatus())

  useEffect(() => {
    const interval = setInterval(() => setStatus(getStatus()), 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`status-badge ${status.open ? 'open' : 'closed'}`}>
      <span className="status-dot"></span>
      <span className="status-label">{status.label}</span>
      {status.open
        ? <span className="status-time">Closes at {status.closes}</span>
        : <span className="status-time">Opens at {status.opens}</span>
      }
    </div>
  )
}
