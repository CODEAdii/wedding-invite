import { useEffect, useState } from 'react'
import Hub from './Hub'
import EventDeck from './EventDeck'

export default function Experience({ onReplay }) {
  const [active, setActive] = useState(null)
  const isOpen = active !== null

  useEffect(() => {
    document.body.classList.toggle('in-event', isOpen)
    return () => document.body.classList.remove('in-event')
  }, [isOpen])

  return (
    <>
      <Hub
        onSelect={(index, rect) => setActive({ index, rect })}
        onReplay={onReplay}
      />
      {isOpen && (
        <EventDeck
          startIndex={active.index}
          originRect={active.rect}
          onClose={() => setActive(null)}
        />
      )}
    </>
  )
}
