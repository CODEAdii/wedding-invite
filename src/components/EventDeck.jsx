import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EventIcon } from './Ornaments'
import { EventMotif } from './Motifs'
import Petals from './Petals'
import { EVENTS, WEDDING } from '../data/events'
import { downloadIcs, MAP_URL } from '../lib/calendar'
import { pad, useCountdown } from '../lib/countdown'

function Arrow({ direction = 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={
          direction === 'left'
            ? 'M20 12H5M11 5.5 4.5 12 11 18.5'
            : 'M4 12h15M13 5.5 19.5 12 13 18.5'
        }
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CelebrationSlide({ event, index, nextName, onNext }) {
  return (
    <section
      className="deck-slide event-theme"
      data-theme={event.id}
      role="group"
      aria-roledescription="slide"
      aria-label={`${event.order} of ${String(EVENTS.length + 1).padStart(2, '0')}: ${event.name}`}
    >
      <div className="slide-motif" aria-hidden="true">
        <EventMotif name={event.id} />
      </div>

      <div className="slide-inner">
        <div className="event-main">
          <section className="event-title">
            <p className="event-eyebrow">
              <span className="event-eyebrow-line" aria-hidden="true" />
              Celebration {event.order} · {event.tag}
            </p>

            <p className="event-hindi">{event.hindi}</p>
            <h1 className="event-name">{event.name}</h1>
            <p className="event-tagline">{event.tagline}</p>

            <div className="event-rule" aria-hidden="true">
              <span className="event-rule-line" />
              <span className="event-rule-icon">
                <EventIcon name={event.icon} />
              </span>
              <span className="event-rule-line" />
            </div>

            <p className="event-note">“{event.note}”</p>
          </section>

          <aside className="event-panel">
            <div className="event-panel-head">
              <span className="event-panel-icon">
                <EventIcon name={event.icon} />
              </span>
              <span>
                {event.name}
                <small>
                  {event.dateShort} · {event.order} of {String(EVENTS.length).padStart(2, '0')}
                </small>
              </span>
            </div>

            <dl className="event-facts">
              <div>
                <dt>When</dt>
                <dd>
                  {event.dateLong}
                  <small>{event.timeDetail || event.time}</small>
                </dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>
                  {event.venue}
                  <small>{WEDDING.address}</small>
                </dd>
              </div>
              <div>
                <dt>Dress code</dt>
                <dd>
                  {event.dress}
                  <span className="event-palette" aria-hidden="true">
                    {event.palette.map((color) => (
                      <i key={color} style={{ background: color }} />
                    ))}
                  </span>
                </dd>
              </div>
            </dl>

            {event.id === 'shaadi' ? (
              <div className="event-parents">
                <div>
                  <span>The groom&apos;s parents</span>
                  <strong>{WEDDING.groom.parents.join(' & ')}</strong>
                </div>
                <div>
                  <span>The bride&apos;s parents</span>
                  <strong>{WEDDING.bride.parents.join(' & ')}</strong>
                </div>
              </div>
            ) : null}

            <div className="event-actions">
              <button
                type="button"
                className="event-btn event-btn-solid"
                onClick={() => downloadIcs(event.calendar)}
              >
                Add to calendar
              </button>
              <a
                className="event-btn event-btn-line"
                href={MAP_URL}
                target="_blank"
                rel="noreferrer"
              >
                Get directions
              </a>
            </div>
          </aside>
        </div>

        <div className="slide-footer">
          <button type="button" className="slide-next" onClick={() => onNext(index + 1)}>
            <span className="slide-next-label">Next</span>
            <span className="slide-next-name">{nextName}</span>
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  )
}

function CountdownSlide({ onClose }) {
  const time = useCountdown()
  const units = [
    { value: pad(time.days), label: 'Days' },
    { value: pad(time.hours), label: 'Hours' },
    { value: pad(time.minutes), label: 'Minutes' },
    { value: pad(time.seconds), label: 'Seconds' },
  ]

  return (
    <section
      className="deck-slide event-theme countdown-slide"
      data-theme="shaadi"
      role="group"
      aria-roledescription="slide"
      aria-label={`${String(EVENTS.length + 1).padStart(2, '0')} of ${String(
        EVENTS.length + 1,
      ).padStart(2, '0')}: The countdown`}
    >
      <div className="slide-motif" aria-hidden="true">
        <EventMotif name="shaadi" />
      </div>

      <div className="slide-inner countdown-inner">
        <div className="countdown-card">
          <p className="hub-section-mark countdown-mark">
            <span>{String(EVENTS.length + 1).padStart(2, '0')}</span> The countdown
          </p>

          <p className="countdown-hindi">॥ शुभ विवाह ॥</p>
          <h2 className="countdown-title">
            Until we say <em>I do</em>
          </h2>
          <p className="countdown-sub">
            Every moment brings us closer to the muhurat — and to celebrating with you.
          </p>

          <div className="countdown-deck-grid" role="timer" aria-live="off">
            {units.map((unit) => (
              <div className="countdown-deck-unit" key={unit.label}>
                <span className="countdown-deck-value" key={unit.value}>
                  {unit.value}
                </span>
                <span className="countdown-deck-label">{unit.label}</span>
              </div>
            ))}
          </div>

          <div className="countdown-details">
            <p className="countdown-date">
              {WEDDING.dateLong} <span aria-hidden="true">·</span> {WEDDING.muhurat}
            </p>
            <p className="countdown-venue">
              {WEDDING.venue} <span aria-hidden="true">·</span> {WEDDING.city}
            </p>
          </div>

          <div className="countdown-actions">
            <button type="button" className="event-btn event-btn-solid" onClick={() => downloadIcs()}>
              Add the wedding to calendar
            </button>
            <a
              className="event-btn event-btn-line"
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </div>

          <p className="countdown-hashtag">{WEDDING.hashtag}</p>

          <button type="button" className="countdown-back" onClick={onClose}>
            Back to all celebrations
          </button>
        </div>
      </div>
    </section>
  )
}

export default function EventDeck({ startIndex = 0, originRect, onClose }) {
  const slides = [...EVENTS, { id: 'countdown', theme: 'shaadi' }]
  const lastIndex = slides.length - 1
  const [activeIndex, setActiveIndex] = useState(startIndex)
  const [expanded, setExpanded] = useState(false)
  const [closing, setClosing] = useState(false)
  const trackRef = useRef(null)
  const rootRef = useRef(null)
  const frameRef = useRef(0)
  const closeTimer = useRef(null)

  const activeSlide = slides[activeIndex]
  const theme = activeSlide.theme || activeSlide.id
  const activeEvent = EVENTS[activeIndex]

  const clipPath =
    originRect && !expanded && typeof window !== 'undefined'
      ? `inset(${Math.max(0, originRect.top)}px ${Math.max(
          0,
          window.innerWidth - originRect.right,
        )}px ${Math.max(0, window.innerHeight - originRect.bottom)}px ${Math.max(
          0,
          originRect.left,
        )}px round 4px)`
      : 'inset(0px 0px 0px 0px round 0px)'

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    track.scrollLeft = startIndex * track.clientWidth
  }, [startIndex])

  useEffect(() => {
    rootRef.current?.focus({ preventScroll: true })
    const id = requestAnimationFrame(() => setExpanded(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  const close = useCallback(() => {
    if (closing) return
    setClosing(true)
    setExpanded(false)
    closeTimer.current = setTimeout(onClose, 560)
  }, [closing, onClose])

  const goTo = useCallback(
    (index) => {
      const track = trackRef.current
      if (!track) return
      const next = Math.max(0, Math.min(index, lastIndex))
      setActiveIndex(next)
      track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
    },
    [lastIndex],
  )

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goTo(activeIndex + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goTo(activeIndex - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, close, goTo])

  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current
      if (!track) return
      track.scrollLeft = activeIndex * track.clientWidth
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [activeIndex])

  const onScroll = () => {
    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      const track = trackRef.current
      if (!track) return
      const next = Math.round(track.scrollLeft / track.clientWidth)
      if (next >= 0 && next <= lastIndex) setActiveIndex(next)
    })
  }

  return (
    <div
      className={`deck-view event-theme ${closing ? 'is-closing' : ''}`}
      data-theme={theme}
      style={{ clipPath }}
      role="dialog"
      aria-modal="true"
      aria-label="The wedding celebrations"
      tabIndex={-1}
      ref={rootRef}
    >
      <div className="deck-progress" aria-hidden="true">
        <span style={{ width: `${((activeIndex + 1) / slides.length) * 100}%` }} />
      </div>

      <div className="deck-track" ref={trackRef} onScroll={onScroll}>
        {EVENTS.map((event, index) => (
          <CelebrationSlide
            key={event.id}
            event={event}
            index={index}
            nextName={index === EVENTS.length - 1 ? 'The countdown' : EVENTS[index + 1].name}
            onNext={goTo}
          />
        ))}
        <CountdownSlide onClose={close} />
      </div>

      <div className="deck-texture" aria-hidden="true" />

      <Petals
        active
        colors={activeEvent?.petals || EVENTS[EVENTS.length - 1].petals}
        count={10}
      />

      <header className="deck-bar">
        <button type="button" className="deck-back" onClick={close}>
          <Arrow direction="left" />
          All celebrations
        </button>
        <span className="deck-mono">
          A <i>·</i> K
        </span>
        <span className="deck-count">
          {pad(activeIndex + 1)} <i>/</i> {pad(slides.length)}
        </span>
      </header>

      <div className="deck-ui">
        <button
          type="button"
          className="deck-arrow"
          onClick={() => goTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous celebration"
        >
          <Arrow direction="left" />
        </button>

        <div className="deck-ui-center">
          <div className="deck-dots" role="tablist" aria-label="Celebration cards">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={slide.name || 'The countdown'}
                className={`deck-dot ${index === activeIndex ? 'active' : ''}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <p className="deck-hint">
            {activeIndex === lastIndex
              ? 'The end · swipe back to revisit'
              : 'Swipe for the next celebration'}
          </p>
        </div>

        <button
          type="button"
          className="deck-arrow"
          onClick={() => goTo(activeIndex + 1)}
          disabled={activeIndex === lastIndex}
          aria-label="Next celebration"
        >
          <Arrow />
        </button>
      </div>
    </div>
  )
}
