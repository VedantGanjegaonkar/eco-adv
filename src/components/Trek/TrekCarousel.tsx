'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'

/** How long each card stays before the next slides in. */
const INTERVAL = 3500
/** After a finger leaves the cards, wait this long before auto-swiping again. */
const RESUME_AFTER = 6000

const PHONE_QUERY = '(max-width: 767px)'
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(PHONE_QUERY), window.matchMedia(REDUCED_QUERY)]
  for (const q of queries) q.addEventListener('change', onChange)
  return () => {
    for (const q of queries) q.removeEventListener('change', onChange)
  }
}
/** Auto-swipe only on phones, and never for people who asked for less motion. */
const canAutoplay = () =>
  window.matchMedia(PHONE_QUERY).matches && !window.matchMedia(REDUCED_QUERY).matches

/**
 * On phones: a swipeable row of cards that advances on its own every few
 * seconds, with story-style progress bars under it. From tablet up the same
 * children lay out as a plain grid and nothing moves.
 *
 * Auto-swipe stops while a finger is on the cards, while the row is scrolled
 * out of view and while the tab is hidden (Instagram's browser keeps pages
 * alive in the background).
 */
export default function TrekCarousel({
  children,
  count,
  kicker,
  label,
  goToLabel,
}: {
  /** One element per slide, already wrapped. */
  children: ReactNode
  count: number
  kicker: string
  label: string
  /** “Show trek {n}”, for the progress buttons; {n} is filled in here. */
  goToLabel: string
}) {
  const track = useRef<HTMLDivElement>(null)
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [active, setActive] = useState(0)
  const [held, setHeld] = useState(false)
  const [inView, setInView] = useState(true)
  const autoplay = useSyncExternalStore(subscribe, canAutoplay, () => false)
  const running = autoplay && inView && !held

  const slides = () => Array.from(track.current?.children ?? []) as HTMLElement[]

  const go = useCallback((i: number) => {
    const el = track.current
    const all = Array.from(el?.children ?? []) as HTMLElement[]
    if (!el || !all[i]) return
    el.scrollTo({ left: all[i].offsetLeft - all[0].offsetLeft, behavior: 'smooth' })
  }, [])

  // Which card is showing, from the scroll position (swipes and auto-swipes alike).
  const onScroll = () => {
    const el = track.current
    const all = slides()
    if (!el || all.length < 2) return
    const step = all[1].offsetLeft - all[0].offsetLeft
    if (step <= 0) return
    setActive(Math.max(0, Math.min(all.length - 1, Math.round(el.scrollLeft / step))))
  }

  const hold = () => {
    clearTimeout(resumeTimer.current)
    setHeld(true)
  }
  const release = () => {
    clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => setHeld(false), RESUME_AFTER)
  }
  useEffect(() => () => clearTimeout(resumeTimer.current), [])

  // Pause when the row is off screen or the tab is in the background.
  useEffect(() => {
    const el = track.current
    if (!el) return
    let visible = true
    const update = () => setInView(visible && !document.hidden)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      update()
    }, { threshold: 0.5 })
    io.observe(el)
    document.addEventListener('visibilitychange', update)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // The next card, every INTERVAL; after the last, back to the first.
  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => go((active + 1) % count), INTERVAL)
    return () => clearTimeout(id)
  }, [running, active, count, go])

  return (
    <div>
      <div className="flex items-baseline justify-between px-5 pt-3.5 pb-2.5 md:hidden">
        <p className="m-0 text-[12px] font-semibold tracking-[0.12em] text-forest-700 uppercase">{kicker}</p>
        <p aria-hidden className="m-0 text-[12px] font-medium text-ink-soft tabular-nums">
          {active + 1} / {count}
        </p>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        onTouchStart={hold}
        onTouchEnd={release}
        onTouchCancel={release}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        className="relative flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {/* Story-style progress: the bar for the card on screen fills over INTERVAL. */}
      <div className="flex justify-center gap-1.5 pt-1 md:hidden">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              hold()
              release()
              go(i)
            }}
            aria-label={goToLabel.replace('{n}', String(i + 1))}
            aria-current={i === active ? 'true' : undefined}
            className="flex h-7 items-center px-0.5"
          >
            <span
              className={`relative block h-[3px] overflow-hidden rounded-full bg-forest-950/15 transition-[width] duration-300 ${i === active ? 'w-8' : 'w-3'}`}
            >
              {i === active && (
                <span
                  key={`${active}-${running}`}
                  className={`absolute inset-0 origin-left rounded-full bg-forest-800 ${running ? 'animate-slide-progress' : ''}`}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
