import { useEffect, useRef } from 'react'
import { CornerFlourish, Divider, EventIcon, Mandala } from './Ornaments'
import { CoupleArt } from './Art'
import Moments from './Moments'
import { EVENTS, WEDDING } from '../data/events'
import { downloadIcs, MAP_URL } from '../lib/calendar'
import { pad, useCountdown } from '../lib/countdown'

function Arrow({ direction = 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={
          direction === 'down'
            ? 'M12 4v15M5.5 12.5 12 19l6.5-6.5'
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

function Ticket({ event, onSelect }) {
  return (
    <button
      type="button"
      className={`ticket ticket-${event.id}`}
      onClick={(nativeEvent) => onSelect(nativeEvent.currentTarget.getBoundingClientRect())}
      aria-label={`Open the ${event.name} celebration`}
      style={{
        '--t-bg': event.card.bg,
        '--t-ink': event.card.ink,
        '--t-accent': event.card.accent,
        '--t-line': event.card.line,
      }}
    >
      <span className="ticket-wash" aria-hidden="true" />
      <span className="ticket-hindi-ghost" aria-hidden="true">
        {event.hindi}
      </span>

      <span className="ticket-head">
        <span className="ticket-index">{event.order}</span>
        <span className="ticket-icon">
          <EventIcon name={event.icon} />
        </span>
        <span className="ticket-tag">{event.tag}</span>
      </span>

      <span className="ticket-body">
        <span className="ticket-hindi">{event.hindi}</span>
        <span className="ticket-name">{event.name}</span>
      </span>

      <span className="ticket-meta">
        {event.dateShort} · {event.time}
        <span className="ticket-venue">{event.venue}</span>
      </span>

      <span className="ticket-foot">
        <span className="ticket-palette" aria-hidden="true">
          {event.palette.map((color) => (
            <i key={color} style={{ background: color }} />
          ))}
        </span>
        <span className="ticket-open">
          Step inside
          <Arrow />
        </span>
      </span>
    </button>
  )
}

export default function Hub({ onSelect, onReplay }) {
  const time = useCountdown()
  const eventsRef = useRef(null)
  const weddingRef = useRef(null)

  const units = [
    { value: pad(time.days), label: 'Days' },
    { value: pad(time.hours), label: 'Hours' },
    { value: pad(time.minutes), label: 'Minutes' },
    { value: pad(time.seconds), label: 'Seconds' },
  ]

  const scrollToEvents = () => {
    eventsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const scrollToWedding = () => {
    weddingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  useEffect(() => {
    const cards = eventsRef.current?.querySelectorAll('.ticket-reveal')
    if (!cards?.length) return

    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="hub">
      <div className="hub-frame" aria-hidden="true">
        <CornerFlourish className="corner corner-tl" />
        <CornerFlourish className="corner corner-tr" />
        <CornerFlourish className="corner corner-bl" />
        <CornerFlourish className="corner corner-br" />
      </div>

      <header className="hub-bar">
        <span className="hub-mono">
          A <i>·</i> K
        </span>
        <span className="hub-bar-welcome">You are warmly invited</span>
        <span className="hub-bar-place">
          <span className="hub-bar-range">{WEDDING.dateRange}</span>
          <span className="hub-bar-city">{WEDDING.city}</span>
          <i aria-hidden="true">✦</i>
        </span>
      </header>

      <main className="hub-main">
        <section className="hub-hero">
          <div className="hub-hero-copy">
            <p className="eyebrow hub-eyebrow">
              <span className="hub-eyebrow-line" aria-hidden="true" />
              Together with our families
            </p>

            <h1 className="hub-names">
              <span className="hub-name">Aditya</span>
              <span className="hub-amp" aria-hidden="true">
                &amp;
              </span>
              <span className="hub-name">Komal</span>
            </h1>

            <p className="hub-couple">
              <span className="hub-couple-part">
                <span className="hub-couple-role">The groom</span>
                <span className="hub-couple-name">{WEDDING.groom.name}</span>
              </span>
              <span className="hub-couple-dot" aria-hidden="true">
                ✦
              </span>
              <span className="hub-couple-part">
                <span className="hub-couple-role">The bride</span>
                <span className="hub-couple-name">{WEDDING.bride.name}</span>
              </span>
            </p>

            <p className="hub-lead">
              invite you to four celebrations across three golden days.
              <br />
              {' '}We would be so happy to have you beside us as we begin our life together.
            </p>

            <Divider className="hub-divider" />

            <p className="hub-date">{WEDDING.dateRange}</p>
            <p className="hub-place">
              {WEDDING.venue} <span aria-hidden="true">·</span> {WEDDING.city}
            </p>
            <p className="hub-hero-note">
              Every celebration is open to all our guests — come to one, or come to them all.
            </p>

            <div className="hub-hero-actions">
              <button type="button" className="hub-cta" onClick={scrollToEvents}>
                Explore the celebrations
                <Arrow direction="down" />
              </button>
              <button type="button" className="hub-cta-secondary" onClick={scrollToWedding}>
                The wedding day
                <Arrow direction="down" />
              </button>
            </div>
          </div>

          <div className="hub-hero-art">
            <Mandala className="hub-hero-mandala" />
            <div className="hub-arch">
              <div className="hub-arch-inner">
                <p className="hub-arch-top">॥ श्री गणेशाय नमः ॥</p>
                <CoupleArt />
              </div>
            </div>
            <p className="hub-art-caption">With love · {WEDDING.city} 2027</p>
          </div>
        </section>

        <section className="hub-welcome">
          <Mandala className="hub-welcome-mandala" />
          <CornerFlourish className="welcome-corner welcome-corner-tr" />
          <CornerFlourish className="welcome-corner welcome-corner-bl" />

          <div className="hub-welcome-letter">
            <p className="hub-section-mark">
              <span>01</span> A warm welcome
            </p>
            <h2 className="hub-welcome-title">
              We&apos;re <em>so glad</em> you&apos;re here.
            </h2>
            <Divider className="hub-welcome-divider" />
            <p className="hub-welcome-text">
              From the first swirl of mehndi to the last blessing of the shaadi, we want to share
              every colour of this week with the people we love. Come for the rituals, stay for
              the music, and dance with us until the very end.
            </p>
            <p className="hub-welcome-sign">
              {WEDDING.groom.name} &amp; {WEDDING.bride.name}
            </p>
            <p className="hub-welcome-family">
              With the {WEDDING.families} families
            </p>
          </div>

          <aside className="hub-welcome-aside">
            <p className="hub-welcome-aside-title">At a glance</p>

            <div className="welcome-fact">
              <span className="welcome-fact-num">04</span>
              <span>
                <strong>Celebrations</strong>
                <small>Mehndi · Sangeet · Haldi · Shaadi</small>
              </span>
            </div>

            <div className="welcome-fact">
              <span className="welcome-fact-num">03</span>
              <span>
                <strong>Days together</strong>
                <small>20 — 22 February 2027</small>
              </span>
            </div>

            <div className="welcome-fact">
              <span className="welcome-fact-num">01</span>
              <span>
                <strong>{WEDDING.city}</strong>
                <small>{WEDDING.venue}</small>
              </span>
            </div>

            <p className="hub-welcome-aside-note">
              Dress in the colours of each celebration — you&apos;ll find a palette inside every
              card.
            </p>
          </aside>
        </section>

        <section className="hub-events" id="celebrations" ref={eventsRef}>
          <header className="hub-section-head">
            <p className="hub-section-mark">
              <span>02</span> The celebrations
            </p>
            <h2 className="hub-section-title">Four celebrations, four moods</h2>
            <p className="hub-section-sub">
              Each celebration opens into its own world. Tap a card to step inside.
            </p>
          </header>

          <div className="ticket-grid">
            {EVENTS.map((event, index) => (
              <div className="ticket-reveal" style={{ '--i': index }} key={event.id}>
                <Ticket
                  event={event}
                  onSelect={(rect) => onSelect(index, rect)}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="hub-bigday" ref={weddingRef}>
          <div className="hub-bigday-inner">
            <div className="bigday-copy">
              <p className="hub-section-mark hub-section-mark-light">
                <span>03</span> The wedding day
              </p>
              <h2 className="bigday-title">{WEDDING.dateLong}</h2>
              <div className="bigday-schedule">
                <span>
                  <b>Baraat</b> 9:00 AM
                </span>
                <span>
                  <b>Muhurat</b> 10:00 AM
                </span>
                <span>
                  <b>Dinner</b> 7:30 PM
                </span>
              </div>
              <p className="bigday-venue">
                {WEDDING.venue}
                <br />
                {WEDDING.address}
              </p>
              <p className="bigday-welcome">Bring your blessings — and your dancing shoes.</p>
            </div>

            <div className="bigday-count">
              <p className="bigday-kicker">Counting down to the muhurat</p>
              <div className="count-grid" role="timer" aria-live="off">
                {units.map((unit) => (
                  <div className="count-unit" key={unit.label}>
                    <span className="count-value" key={unit.value}>
                      {unit.value}
                    </span>
                    <span className="count-label">{unit.label}</span>
                  </div>
                ))}
              </div>
              <p className="bigday-hashtag">{WEDDING.hashtag}</p>
            </div>
          </div>

          <div className="bigday-actions">
            <button type="button" className="btn btn-gold" onClick={() => downloadIcs()}>
              Add the wedding to calendar
            </button>
            <a className="btn btn-outline" href={MAP_URL} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
        </section>

        <Moments />

        <footer className="hub-foot">
          <p className="hub-foot-names">
            {WEDDING.groom.name} &amp; {WEDDING.bride.name}
          </p>
          <p className="hub-foot-tag">{WEDDING.hashtag}</p>
          <p className="hub-foot-thanks">
            Your presence is the only gift we could wish for — we can&apos;t wait to celebrate
            with you.
          </p>
          <button type="button" className="hub-foot-replay" onClick={onReplay}>
            Open the envelope again
          </button>
          <p className="hub-foot-small">With love, the {WEDDING.families} families</p>
        </footer>
      </main>
    </div>
  )
}
