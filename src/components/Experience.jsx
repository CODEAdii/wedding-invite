import { useEffect, useState } from 'react'
import Hub from './Hub'
import EventView from './EventView'
import { EVENTS } from '../data/events'

export default function Experience({ onReplay }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const isOpen = activeIndex !== null

  useEffect(() => {
    document.body.classList.toggle('in-event', isOpen)
    return () => document.body.classList.remove('in-event')
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setActiveIndex((current) => (current + 1) % EVENTS.length)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setActiveIndex((current) => (current + EVENTS.length - 1) % EVENTS.length)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  return (
    <>
      <Hub onSelect={setActiveIndex} onReplay={onReplay} />
      {isOpen && (
        <EventView
          key={EVENTS[activeIndex].id}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={(delta) =>
            setActiveIndex((current) => (current + delta + EVENTS.length) % EVENTS.length)
          }
        />
      )}
    </>
  )
}
