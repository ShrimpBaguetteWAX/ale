import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type React from 'react'
import { createPortal } from 'react-dom'
import type { TavernFighter } from '@/chain/types'
import { asset } from '@/assets'
import { elementBackground, elementIcon, fighterArt, fighterArtFallback } from '@/tavern/fighterStats'
import { TIERS, TIER_ORDER, type Tier } from '@/tavern/recruitTier'

/*
   The recruit reveal: a cut to its own scene, then three strikes.

   An angled cut wipes the tavern away to a dark scene of its own, so nothing
   of the page competes with it and nothing of the recruit is shown early.
   The card waits there while the chain answers, then is struck once per step
   up the ladder - C once, B twice, A and S three times - and the last strike
   splits it. A D simply turns over. Afterwards the cut wipes away the other
   way and the card flies into the recruit's place on the page, the element
   marked `data-recruit-slot`.

   One angle for every line, the tier colour and white, no sound. A tap skips
   to the end, and once it has landed a tap continues.
*/

/* Per tier, S first. */
const RUMBLE = [1150, 900, 680, 460, 260]
const RUMBLE_SIZE = [3.2, 2.6, 2, 1.4, 0.8]
const IMPACT = [9, 6, 0, 0, 0]
const STRIKES = [3, 3, 2, 1, 0]
/* How long the cut takes to cover the screen. */
const CUT = 450
/* Met on walking in, the scene is already there: the card first rises into
   it and settles before anything is struck, so it does not start abruptly. */
const ENTRANCE = 1100
/* The slashes behind the card: y, height, colour, delay. */
type Slash = [string, string, string, number]
const FULL: Slash[] = [
  ['16%', '64px', 'var(--c)', 0],
  ['31%', '8px', '#fff', 0.07],
  ['58%', '96px', 'color-mix(in srgb, var(--c) 45%, transparent)', 0.14],
  ['77%', '6px', '#fff', 0.21],
]
const SLASHES: Slash[][] = [FULL, FULL, [FULL[0], FULL[2]], [], []]
/* Each strike's angle and offset from the card's centre; the last splits it. */
const STRIKE_LINES = [
  { a: '24deg', off: '-38px' },
  { a: '-8deg', off: '30px' },
  { a: 'var(--rr-ang)', off: '0px' },
]
const JOLT = [
  ['10px', '-6px'],
  ['-10px', '4px'],
  ['6px', '6px'],
]
const LOGO = asset('/assets/logo.webp')
/* The card's colour while the chain has not said what it is. */
const WAITING = { color: '#8b6cff', ink: '#fff' }

export function RecruitReveal({
  fighter,
  tier,
  covered = false,
  onLanding,
  onClose,
}: {
  /** Both missing while the chain is still answering: the card waits. */
  fighter?: TavernFighter
  tier?: Tier
  /** Start with the scene already covering the screen, for a recruit met on walking in. */
  covered?: boolean
  /** The card is on its way into the page: the page can be itself again. */
  onLanding?: () => void
  onClose: () => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)
  const [leaving, setLeaving] = useState(false)
  /* 0 plays it; anything after is a skip, drawn straight at the end. */
  const [run, setRun] = useState(0)
  const timers = useRef<number[]>([])
  const opened = useRef(performance.now())
  const ready = !!fighter && !!tier
  const i = tier ? TIER_ORDER.indexOf(tier) : -1
  const t = tier ? TIERS[tier] : WAITING

  useLayoutEffect(() => {
    const el = root.current
    if (!el || !ready) return
    const instant = run > 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.classList.toggle('rr--instant', instant)
    /* What is left of the cut, so the strikes start once it covers the screen;
       or, already covered, the card's entrance. */
    const entrance = covered && run === 0 && !instant
    const wait = covered ? (entrance ? ENTRANCE : 0) : Math.max(0, CUT - (performance.now() - opened.current))
    if (entrance) el.classList.add('rr--intro')
    const $ = (q: string) => el.querySelector(q) as HTMLElement
    const $$ = (q: string) => [...el.querySelectorAll(q)] as HTMLElement[]
    const at = (ms: number, fn: () => void) => {
      if (instant) fn()
      else timers.current.push(window.setTimeout(fn, ms + wait))
    }
    const card = $('.rr__card')
    const finish = (from: number) => {
      at(from, () => $('.rr__badge').classList.add('on'))
      at(from + 140, () => $('.rr__plate').classList.add('on'))
      at(from + 300, () => {
        card.classList.remove('rumble', 'hold')
        card.classList.add('settle')
        setDone(true)
      })
    }
    const split = () => {
      card.classList.remove('rumble', 'hold')
      $('.rr__back').classList.add('gone')
      $('.rr__halves').classList.add('on')
      $('.rr__front').classList.add('on')
      $$('.rr__mark').forEach((m) => m.classList.remove('on'))
      $$('.rr__slash').forEach((s) => s.classList.add('on'))
      if (IMPACT[i] && !instant) {
        el.classList.remove('impact')
        void el.offsetWidth
        el.classList.add('impact')
      }
    }

    at(0, () => {
      el.classList.remove('rr--intro')
      el.classList.add('rr--lift')
      card.classList.add('rumble')
      if (i <= 2) card.classList.add('charged')
    })
    const R = RUMBLE[i]
    const n = STRIKES[i]
    if (n === 0) {
      at(R, () => {
        card.classList.remove('rumble')
        $('.rr__back').classList.add('flipaway')
        $('.rr__front').classList.add('on', 'flipin')
      })
      finish(R + 520)
    } else {
      const strikes = $$('.rr__strike').slice(3 - n)
      const marks = $$('.rr__mark').slice(3 - n)
      const slashes = $$('.rr__slash')
      const gap = n === 1 ? 340 : n === 2 ? 320 : 300
      let c = R * 0.45
      strikes.forEach((strike, k) => {
        const last = k === strikes.length - 1
        if (last && i === 0) {
          at(c, () => card.classList.add('hold'))
          c += 240
        }
        const jolt = JOLT[3 - n + k]
        at(c, () => {
          strike.classList.add('on')
          card.style.setProperty('--jx', jolt[0])
          card.style.setProperty('--jy', jolt[1])
          card.classList.remove('jolt')
          void card.offsetWidth
          card.classList.add('jolt')
          if (!last) {
            marks[k]?.classList.add('on')
            slashes[k * 2]?.classList.add('on')
          }
        })
        if (last) at(c + 60, split)
        c += gap
      })
      finish(c - gap + 380)
    }
    const list = timers.current
    return () => {
      list.forEach(clearTimeout)
      timers.current = []
    }
  }, [i, run, ready, covered])

  /* The cut wipes away and the card flies into the recruit's place. */
  const leave = () => {
    const el = root.current
    if (!el) return
    setLeaving(true)
    el.classList.remove('rr--instant')
    el.classList.add('rr--leaving')
    onLanding?.()
    const card = el.querySelector('.rr__card') as HTMLElement
    const slot = document.querySelector('[data-recruit-slot]')
    const a = card.getBoundingClientRect()
    const b = slot?.getBoundingClientRect()
    card.style.transition = 'transform 0.5s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.25s 0.35s'
    if (b && b.height > 0) {
      /* The card is already scaled up a little; a translate inside that scale goes further. */
      const own = parseFloat(getComputedStyle(card).scale) || 1
      const dx = (b.left + b.width / 2 - (a.left + a.width / 2)) / own
      const dy = (b.top + b.height / 2 - (a.top + a.height / 2)) / own
      card.style.transform = `translate(${dx}px, ${dy}px) scale(${b.height / a.height})`
    }
    card.style.opacity = '0'
    window.setTimeout(onClose, 650)
  }

  /* A tap skips; once landed, a tap continues. Nothing while the chain answers. */
  const tap = () => {
    if (!ready || leaving) return
    if (done) leave()
    else setRun((r) => r + 1)
  }
  const tapRef = useRef(tap)
  tapRef.current = tap
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        tapRef.current()
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])

  const style = {
    '--c': t.color,
    '--ink': t.ink,
    '--q': IMPACT[i] ?? 0,
    '--rq': RUMBLE_SIZE[i] ?? 0,
  } as React.CSSProperties
  /* On the body: the screens sit in containers that would trap a fixed layer. */
  return createPortal(
    <div
      ref={root}
      key={run}
      className={`rr${covered || run > 0 ? ' rr--covered' : ''}${ready ? '' : ' rr--waiting'}`}
      style={style}
      role="dialog"
      aria-modal="true"
      aria-label={ready ? `A new recruit: tier ${tier}, ${fighter.classname}` : 'A new recruit'}
      onClick={tap}
    >
      <div className="rr__cut" />
      <i className="rr__edge" />
      <div className="rr__cam">
        {(SLASHES[i] ?? []).map(([y, h, col, d], k) => (
          <div
            key={k}
            className="rr__slash"
            style={{ '--y': y, '--h': h, '--col': col, '--d': `${d}s` } as React.CSSProperties}
          />
        ))}
        <div className="rr__card">
          <div className="rr__in">
            {ready && (
              <div className="rr__front">
                <div className="rr__art" style={{ backgroundImage: `url('${elementBackground(fighter.element)}')` }}>
                  <img
                    src={fighterArt(fighter)}
                    alt=""
                    onError={(e) => {
                      e.currentTarget.src = fighterArtFallback()
                    }}
                  />
                  <span className="rr__badge">{tier}</span>
                </div>
                <div className="rr__body">
                  <div className="rr__name">{fighter.classname}</div>
                  <div className="rr__sub">
                    <img src={elementIcon(fighter.element)} alt="" />
                    <span>
                      {fighter.racename} · {fighter.element}
                    </span>
                  </div>
                </div>
              </div>
            )}
            <div className="rr__back">
              <img src={LOGO} alt="" />
            </div>
            <div className="rr__halves">
              <div className="rr__half rr__half--a">
                <img src={LOGO} alt="" />
              </div>
              <div className="rr__half rr__half--b">
                <img src={LOGO} alt="" />
              </div>
            </div>
            {STRIKE_LINES.map((s, k) => (
              <i key={k} className="rr__mark" style={{ '--a': s.a, '--off': s.off } as React.CSSProperties} />
            ))}
          </div>
        </div>
        {STRIKE_LINES.map((s, k) => (
          <i key={k} className="rr__strike" style={{ '--a': s.a, '--off': s.off } as React.CSSProperties} />
        ))}
        {ready && (
          <div className="rr__plate">
            <span className="rr__plateL">{tier}</span>
            <span className="rr__plateT">
              <b>
                Tier {tier} · {TIERS[tier].word}
              </b>
              <span>{TIERS[tier].top} of all live fighters</span>
            </span>
          </div>
        )}
        <div className="rr__hint">{!ready ? 'Waiting for the chain' : done ? 'Tap to continue' : 'Tap to skip'}</div>
      </div>
    </div>,
    document.body,
  )
}
