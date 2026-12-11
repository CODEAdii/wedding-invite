import { useEffect, useRef } from 'react'
import { CornerFlourish, EventIcon } from './Ornaments'
import { EventMotif } from './Motifs'
import Petals from './Petals'
import { EVENTS, WEDDING } from '../data/events'
import { downloadIcs, MAP_URL } from '../lib/calendar'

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

export default function EventView({ index, onClose, onNavigate }) {
  const event = EVENTS[index]
  const previous = EVENTS[(index + EVENTS.length - 1) % EVENTS.length]
  const next = EVENTS[(index + 1) % EVENTS.length]
  const viewRef = useRef(null)

  useEffect(() => {
    viewRef.current?.scrollTo({ top: 0 })
    viewRef.current?.focus({ preventScroll: true })
  }, [index])

  return (
    <div
      className={`event-view event-${event.id}`}
      data-theme={event.id}
      role="dialog"
      aria-modal="true"
      aria-label={`${event.name} celebration`}
      tabIndex={-1}
      ref={viewRef}
    >
      <div className="event-motif-bg" aria-hidden="true">
        <EventMotif name={event.id} />
      </div>

      <div className="event-frame" aria-hidden="true">
        <CornerFlourish className="corner corner-tl" />
        <CornerFlourish className="corner corner-tr" />
        <CornerFlourish className="corner corner-bl" />
        <CornerFlourish className="corner corner-br" />
      </div>

      <Petals active colors={event.petals} count={12} />

      <header className="event-bar">
        <button type="button" className="event-back" onClick={onClose}>
          <Arrow direction="left" />
          All celebrations
        </button>
        <span className="event-bar-mono">
          A <i>·</i> K
        </span>
        <span className="event-bar-count">
          {String(index + 1).padStart(2, '0')} <i>/</i> 04
        </span>
      </header>

      <main className="event-main">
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
                {event.dateShort} · {event.order} of 04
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
                <small>
                  {WEDDING.venue}, {WEDDING.city}
                </small>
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
      </main>

      <footer className="event-foot">
        <button
          type="button"
          className="event-nav event-nav-prev"
          onClick={() => onNavigate(-1)}
        >
          <Arrow direction="left" />
          <span>
            <small>Previous</small>
            {previous.name}
          </span>
        </button>

        <span className="event-foot-mark" aria-hidden="true">
          ✦
        </span>

        <button
          type="button"
          className="event-nav event-nav-next"
          onClick={() => onNavigate(1)}
        >
          <span>
            <small>Next</small>
            {next.name}
          </span>
          <Arrow />
        </button>
      </footer>
    </div>
  )
}
