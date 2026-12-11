import { EVENTS, WEDDING } from '../data/events'

const FALLBACK_CALENDAR = {
  start: '20270222T033000Z',
  end: '20270222T173000Z',
  summary: 'Wedding of Aditya Maurya & Komal Sharma',
  location: `${WEDDING.venue}, ${WEDDING.address}`,
  description:
    'Celebrate the wedding of Aditya and Komal. Baraat at 9:00 AM, muhurat at 10:00 AM IST, dinner at 7:30 PM.',
  filename: 'Aditya-Komal-Wedding.ics',
}

const WEDDING_CALENDAR = EVENTS.find((event) => event.id === 'shaadi')?.calendar || FALLBACK_CALENDAR

export function downloadIcs(event = WEDDING_CALENDAR) {
  const dateLines = [`DTSTART:${event.start}`]
  if (event.end) {
    dateLines.push(`DTEND:${event.end}`)
  } else {
    dateLines.push('DURATION:PT3H')
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aditya and Komal Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.filename.replace(/\.ics$/, '').toLowerCase()}@invite`,
    'DTSTAMP:20260101T000000Z',
    ...dateLines,
    `SUMMARY:${event.summary}`,
    `LOCATION:${event.location}`,
    `DESCRIPTION:${event.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = event.filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

const MAP_DESTINATION = WEDDING.coords
  ? WEDDING.coords.replace(/\s+/g, '')
  : `${WEDDING.venue}, ${WEDDING.address}`

export const MAP_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  MAP_DESTINATION,
)}`
