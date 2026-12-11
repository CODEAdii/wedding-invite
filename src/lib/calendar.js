const WEDDING = {
  start: '20270222T043000Z',
  end: '20270222T173000Z',
  summary: 'Wedding of Aditya & Komal',
  location: 'The Grand Palace Lawns, Amer Road, Jaipur, Rajasthan',
  description:
    'Celebrate the wedding of Aditya and Komal. Baraat at 9:00 AM, muhurat at 10:00 AM IST, dinner at 7:30 PM. Please arrive by 8:30 AM.',
  filename: 'Aditya-Komal-Wedding.ics',
}

export function downloadIcs(event = WEDDING) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Aditya and Komal Wedding//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.filename.replace(/\.ics$/, '').toLowerCase()}@invite`,
    'DTSTAMP:20260101T000000Z',
    `DTSTART:${event.start}`,
    `DTEND:${event.end}`,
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

export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=The+Grand+Palace+Lawns+Amer+Road+Jaipur'
