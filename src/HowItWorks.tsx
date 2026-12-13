import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import markSvg from './assets/openstrap-mark.svg?raw'
import { Head } from './ui'
import './HowItWorks.css'

// The OpenStrap ring mark, drawn inline so it can be white inside the diagram.
const MARK_D = /\sd="([^"]+)"/.exec(markSvg)?.[1] ?? ''

/*
 * "How it works": an interactive flow chart of three ways health data travels,
 * which acts out, on a loop, what happens when the maker stops sharing,
 * plus cited facts on who controls access today.
 *
 * Every claim here must stay true. Device facts come from the edge/protocol code;
 * third-party facts link to the company's own page. Check both before editing.
 */

const EASE = [0.22, 1, 0.36, 1] as const

type Scenario = 'none' | 'both'
type Icon = 'band' | 'phone' | 'cloud' | 'api' | 'heart' | 'strap' | 'sensor' | 'app'
// Tags spell out who controls what: amber = maker control, green = what OpenStrap does instead.
type Tag = { text: string; tone: 'maker' | 'us' }
type Node = { id: string; f: number; c: number; label: string; sub?: string; icon: Icon; us?: boolean; tags?: Tag[] }
// `breaks`: this link is cut when the maker shuts access. Everything that depended only on it goes dark.
type Edge = { from: string; to: string; label?: string; dashed?: boolean; breaks?: boolean; off?: number }
type View = { key: string; tab: string; nodes: Node[]; edges: Edge[]; captions: Record<Scenario, string> }

// The chart acts this out on a loop: a normal day, then the maker shutting both doors.
const PHASES: { key: Scenario; title: string; ms: number }[] = [
  { key: 'none', title: 'Everything working', ms: 4200 },
  { key: 'both', title: 'The maker cuts off Apple Health and closes its API', ms: 5200 },
]

const VIEWS: View[] = [
  {
    key: 'other',
    tab: 'Other apps',
    nodes: [
      { id: 'band', f: 80, c: 190, label: 'Your band', icon: 'band' },
      { id: 'app', f: 255, c: 190, label: 'Maker’s app', icon: 'app', tags: [{ text: 'Paywall', tone: 'maker' }] },
      { id: 'cloud', f: 440, c: 90, label: 'Maker’s cloud', icon: 'cloud', tags: [{ text: 'Closed scoring', tone: 'maker' }] },
      { id: 'api', f: 630, c: 90, label: 'Maker’s API', sub: 'Approval required', icon: 'api' },
      { id: 'health', f: 630, c: 290, label: 'Apple Health', sub: 'or Health Connect', icon: 'heart' },
      { id: 'agg', f: 830, c: 190, label: 'Other apps', sub: 'e.g. Bevel', icon: 'app' },
      { id: 'aggCloud', f: 1020, c: 190, label: 'Their cloud', sub: 'Account and sync', icon: 'cloud' },
    ],
    edges: [
      { from: 'band', to: 'app' },
      { from: 'app', to: 'cloud' },
      { from: 'cloud', to: 'api', breaks: true },
      { from: 'app', to: 'health', label: 'Only what the maker picks', breaks: true },
      { from: 'api', to: 'agg' },
      { from: 'health', to: 'agg' },
      { from: 'agg', to: 'aggCloud', label: 'Sync' },
    ],
    captions: {
      none: 'Other apps never talk to your band. They see only what the maker chooses to share, through Apple Health or the maker’s API. The maker also sets the price, and keeps how its scores are calculated to itself.',
      both: 'The maker stops writing to Apple Health and closes its API. Nothing reaches the other app any more, and it has no other way to talk to your band.',
    },
  },
  {
    key: 'openstrap',
    tab: 'OpenStrap',
    nodes: [
      { id: 'band', f: 130, c: 80, label: 'Wearable', sub: 'WHOOP, more in beta', icon: 'band' },
      { id: 'strap', f: 130, c: 190, label: 'Heart-rate strap', sub: 'Bluetooth standard', icon: 'strap' },
      { id: 'sensor', f: 130, c: 300, label: 'More sensors', sub: 'Scales, thermometers', icon: 'sensor' },
      {
        id: 'us',
        f: 560,
        c: 170,
        label: 'OpenStrap',
        sub: 'Reads, computes, shows',
        icon: 'phone',
        us: true,
      },
      { id: 'apple', f: 980, c: 110, label: 'Apple Health', sub: 'Optional', icon: 'heart' },
      { id: 'hc', f: 980, c: 250, label: 'Health Connect', sub: 'Optional', icon: 'heart' },
    ],
    edges: [
      { from: 'band', to: 'us' },
      { from: 'strap', to: 'us', label: 'Bluetooth' },
      { from: 'sensor', to: 'us' },
      { from: 'us', to: 'apple', dashed: true },
      { from: 'us', to: 'hc', dashed: true },
    ],
    captions: {
      none: 'OpenStrap pairs with your devices over Bluetooth and reads them directly: one wearable, plus heart-rate straps and other sensors. Everything is computed on your phone with published methods, with nothing behind a paywall. Sending results to Apple Health or Health Connect is up to you.',
      both: 'Nothing changes. OpenStrap reads your devices over Bluetooth and never depended on the maker’s app, cloud or API. Writing your results to Apple Health and Health Connect keeps working too.',
    },
  },
]

// Each fact links to the company's own page.
const FACTS = [
  {
    who: 'Oura',
    text: 'Since December 2025, apps can only reach Oura data through Oura’s own approval flow. Personal access tokens were retired.',
    href: 'https://cloud.ouraring.com/v2/docs',
    source: 'Oura API documentation',
  },
  {
    who: 'WHOOP',
    text: 'WHOOP’s Apple Health integration doesn’t send HRV, and its Recovery and Strain scores aren’t part of what it shares.',
    href: 'https://support.whoop.com/s/article/Apple-Health-Integration?language=en_US',
    source: 'WHOOP Support',
  },
  {
    who: 'Garmin',
    text: 'Garmin’s Health API is available only to business developers that Garmin approves.',
    href: 'https://developer.garmin.com/gc-developer-program/health-api',
    source: 'Garmin Developers',
  },
  {
    who: 'Bevel',
    text: 'Bevel’s own release notes say Oura data can arrive late because of Oura’s API.',
    href: 'https://apps.apple.com/us/app/bevel-all-in-one-health-app/id6456176249',
    source: 'Bevel on the App Store',
  },
]

export default function HowItWorks() {
  const [active, setActive] = useState(0)
  const [phase, setPhase] = useState(0)
  const flowRef = useRef<HTMLDivElement>(null)
  const inView = useInView(flowRef, { amount: 0.4 })
  const reduce = useReducedMotion()
  const vertical = useMedia('(max-width: 760px)')
  const view = VIEWS[active]
  const playing = !reduce && inView
  const scenario = PHASES[phase].key

  // advance through the story while visible; a tab change starts it over
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setPhase((p) => (p + 1) % PHASES.length), PHASES[phase].ms)
    return () => clearTimeout(t)
  }, [playing, phase])

  const pickView = (i: number) => {
    setActive(i)
    setPhase(0)
  }

  return (
    <section className="sec sec--night how" id="how" aria-labelledby="how-title">
      <div className="wrap">
      <Head
        id="how-title"
        eyebrow="How it works"
        title={
          <>
            Your band talks to your phone. <span>No one in between.</span>
          </>
        }
        sub="Other apps wait for the maker’s cloud to pass your data along. OpenStrap reads the device over Bluetooth."
      />

      <div className="flow" ref={flowRef}>
        <div className="flow__bar">
          <div className="tabs" role="tablist" aria-label="Ways your data can travel">
            {VIEWS.map((v, i) => (
              <button
                key={v.key}
                role="tab"
                id={`tab-${v.key}`}
                aria-selected={i === active}
                aria-controls="flow-panel"
                className="tabs__tab"
                onClick={() => pickView(i)}
              >
                {i === active && (
                  <motion.span layoutId="tab-pill" className="tabs__pill" transition={{ duration: 0.45, ease: EASE }} />
                )}
                <span className="tabs__text">{v.tab}</span>
              </button>
            ))}
          </div>

        </div>

        <div id="flow-panel" role="tabpanel" aria-labelledby={`tab-${view.key}`} className="flow__panel">
          <div className="story">
            <div className="story__steps" aria-hidden="true">
              {PHASES.map((p, i) => (
                <span key={p.key} className={`story__step${i < phase ? ' is-done' : ''}`}>
                  {i === phase && (
                    <span
                      key={`${active}-${phase}`}
                      className="story__fill"
                      style={{ animationDuration: `${p.ms}ms`, animationPlayState: playing ? 'running' : 'paused' }}
                    />
                  )}
                </span>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={phase}
                className={`story__title${phase > 0 ? ' story__title--break' : ''}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {PHASES[phase].title}
              </motion.p>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={view.key + (vertical ? '-v' : '-h')}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Diagram view={view} scenario={scenario} vertical={vertical} />
            </motion.div>
          </AnimatePresence>

          <p className="flow__caption" aria-live={playing ? 'off' : 'polite'}>
            {view.captions[scenario]}
          </p>
          {view.key === 'openstrap' && (
            <p className="flow__note">
              Some devices use open Bluetooth standards. Others use private protocols, which the community supports on a
              best-effort basis.
            </p>
          )}
        </div>
      </div>
      </div>
    </section>
  )
}

/* ---------- Outage propagation ---------- */

type NodeState = 'live' | 'partial' | 'dead'

/**
 * Cut the links the scenario breaks, then walk downstream: a node with incoming links
 * goes dark when all of them are dead, and is "partial" when only some are.
 * `step` records how many hops from the cut a thing died, for the ripple delay.
 */
function propagate(view: View, scenario: Scenario) {
  const isCut = (e: Edge) => !!e.breaks && scenario === 'both'
  const incoming = (id: string) => view.edges.filter((e) => e.to === id)
  const nodeState = new Map<string, NodeState>(view.nodes.map((n) => [n.id, 'live']))
  const step = new Map<string, number>()
  const edgeDead = (e: Edge) => isCut(e) || nodeState.get(e.from) === 'dead'

  for (let pass = 1; pass <= view.nodes.length; pass++) {
    let changed = false
    for (const n of view.nodes) {
      const ins = incoming(n.id)
      if (!ins.length || nodeState.get(n.id) === 'dead') continue
      const dead = ins.filter(edgeDead).length
      const next: NodeState = dead === 0 ? 'live' : dead === ins.length ? 'dead' : 'partial'
      if (next !== nodeState.get(n.id)) {
        nodeState.set(n.id, next)
        step.set(n.id, pass)
        changed = true
      }
    }
    if (!changed) break
  }
  return { isCut, edgeDead, nodeState, step }
}

/* ---------- Diagram ---------- */

const H = { flow: 1100, cross: 380, w: 152, h: 66, usW: 190, usH: 100 }
const V = { flow: 960, cross: 380, w: 100, h: 62, usW: 150, usH: 84, scale: 0.86 }
const RIPPLE = 0.35 // seconds per hop

function Diagram({ view, scenario, vertical }: { view: View; scenario: Scenario; vertical: boolean }) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const geo = vertical ? V : H
  const scale = vertical ? V.scale : 1
  const { isCut, edgeDead, nodeState, step } = propagate(view, scenario)
  const breaking = scenario !== 'none'

  const box = (n: Node) => {
    const w = n.us ? geo.usW : geo.w
    const h = n.us ? geo.usH : geo.h
    const along = n.f * scale
    return { cx: vertical ? n.c : along, cy: vertical ? along : n.c, w, h }
  }
  const byId = Object.fromEntries(view.nodes.map((n) => [n.id, box(n)]))

  const pathFor = (e: Edge) => {
    const a = byId[e.from]
    const b = byId[e.to]
    const off = e.off ?? 0
    if (!vertical) {
      const forward = b.cx > a.cx
      const x1 = forward ? a.cx + a.w / 2 : a.cx - a.w / 2
      const x2 = forward ? b.cx - b.w / 2 : b.cx + b.w / 2
      const y1 = a.cy + off
      const y2 = b.cy + off
      const dx = (x2 - x1) / 2
      return { d: `M${x1} ${y1}C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 }
    }
    const forward = b.cy > a.cy
    const y1 = forward ? a.cy + a.h / 2 : a.cy - a.h / 2
    const y2 = forward ? b.cy - b.h / 2 : b.cy + b.h / 2
    const x1 = a.cx + off
    const x2 = b.cx + off
    const dy = (y2 - y1) / 2
    return { d: `M${x1} ${y1}C${x1} ${y1 + dy} ${x2} ${y2 - dy} ${x2} ${y2}`, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 }
  }

  const w = vertical ? geo.cross : geo.flow
  const h = vertical ? geo.flow : geo.cross
  const label = (id: string) => view.nodes.find((n) => n.id === id)?.label
  const description =
    view.edges.map((e) => `${label(e.from)} to ${label(e.to)}${isCut(e) ? ' (cut)' : ''}`).join(', ') +
    (breaking
      ? `. Dark: ${view.nodes.filter((n) => nodeState.get(n.id) === 'dead').map((n) => n.label).join(', ') || 'nothing'}.`
      : '.')
  const usNode = view.nodes.find((n) => n.us)

  return (
    <svg
      className={`diagram${vertical ? ' diagram--v' : ''}`}
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={`${view.tab}: ${description}`}
    >
      <defs>
        <linearGradient id={`us-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dd4423" />
          <stop offset="0.52" stopColor="#a23f78" />
          <stop offset="1" stopColor="#5236be" />
        </linearGradient>
      </defs>

      {view.edges.map((e, i) => {
        const { d, mx, my } = pathFor(e)
        const cut = isCut(e)
        const dead = edgeDead(e)
        const delay = cut ? 0 : (step.get(e.from) ?? 0) * RIPPLE
        const dur = `${2.2 + (i % 3) * 0.35}s`
        return (
          <g
            key={i}
            className={`edge${dead ? ' edge--dead' : ''}${e.dashed ? ' edge--dashed' : ''}`}
            style={{ transitionDelay: `${delay}s` }}
          >
            <path d={d} className="edge__line" style={{ transitionDelay: `${delay}s` }} />
            {!reduce && !dead && (
              <circle key={`live-${scenario}`} r="3.2" className="edge__dot">
                <animateMotion dur={dur} repeatCount="indefinite" path={d} begin={`${(i * 0.37) % 1.4}s`} />
              </circle>
            )}
            {/* on a cut link, data still leaves the source but stops at the break */}
            {!reduce && cut && (
              <circle key={`cut-${scenario}`} r="3.2" className="edge__dot edge__dot--stopped">
                <animateMotion
                  dur={dur}
                  repeatCount="indefinite"
                  path={d}
                  keyPoints="0;0.46"
                  keyTimes="0;1"
                  calcMode="linear"
                />
                <animate attributeName="opacity" values="1;1;0" keyTimes="0;0.75;1" dur={dur} repeatCount="indefinite" />
              </circle>
            )}
            {e.label && !cut && (
              <text x={mx} y={my - 10} className="edge__label" textAnchor="middle">
                {e.label}
              </text>
            )}
            <AnimatePresence>
              {cut && (
                <motion.g
                  key="x"
                  className="edge__cut"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  style={{ x: mx, y: my }}
                >
                  <circle r="11" />
                  <path d="M-4 -4 4 4M4 -4 -4 4" />
                  <text y="28" textAnchor="middle" className="edge__cut-label">
                    {e.to === 'health' ? 'Stopped writing' : 'API closed'}
                  </text>
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        )
      })}

      {view.nodes.map((n) => {
        const b = byId[n.id]
        const x = b.cx - b.w / 2
        const y = b.cy - b.h / 2
        const state = nodeState.get(n.id)
        const delay = (step.get(n.id) ?? 0) * RIPPLE
        return (
          <g
            key={n.id}
            className={`node${n.us ? ' node--us' : ''} node--${state}`}
            style={{ transitionDelay: `${delay}s` }}
          >
            <rect
              x={x}
              y={y}
              width={b.w}
              height={b.h}
              rx={n.us ? 22 : 16}
              style={{ ...(n.us ? { fill: `url(#us-${uid})` } : {}), transitionDelay: `${delay}s` }}
            />
            {n.us ? (
              // mark viewBox is 118..470 (352 wide), centred on 294
              <path
                d={MARK_D}
                className="node__mark"
                transform={`translate(${b.cx} ${y + 26}) scale(${24 / 352}) translate(-294 -294)`}
              />
            ) : (
              <NodeIcon icon={n.icon} x={b.cx} y={y + 20} />
            )}
            <text x={b.cx} y={y + (n.us ? 56 : vertical ? 48 : 44)} textAnchor="middle" className="node__label">
              {n.label}
            </text>
            {n.sub && (
              <text x={b.cx} y={y + (n.us ? 74 : 58)} textAnchor="middle" className="node__sub">
                {n.sub}
              </text>
            )}
            {n.tags && <Tags tags={n.tags} cx={b.cx} y={y + b.h + 20} dim={state === 'dead'} />}
            <AnimatePresence>
              {state === 'partial' && (
                <motion.g
                  key="partial"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay }}
                >
                  <rect x={b.cx - 30} y={y - 12} width="60" height="20" rx="10" className="badge badge--partial" />
                  <text x={b.cx} y={y + 2} textAnchor="middle" className="badge__text">
                    Partial
                  </text>
                </motion.g>
              )}
            </AnimatePresence>
          </g>
        )
      })}

      <AnimatePresence>
        {usNode && breaking && (
          <motion.g
            key="ok"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 380, damping: 20 }}
            style={{ x: byId[usNode.id].cx, y: byId[usNode.id].cy - byId[usNode.id].h / 2 - 2 }}
          >
            <rect x="-64" y="-13" width="128" height="26" rx="13" className="badge badge--ok" />
            <path d="M-48 0l4 4 7-8" className="badge__check" />
            <text x="8" y="4.5" textAnchor="middle" className="badge__text badge__text--ok">
              Not affected
            </text>
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  )
}

function Tags({ tags, cx, y, dim }: { tags: Tag[]; cx: number; y: number; dim: boolean }) {
  // ~7px per character at the 12.5px tag size, plus padding
  const widths = tags.map((t) => t.text.length * 7.1 + 22)
  const gap = 8
  const total = widths.reduce((a, b) => a + b, 0) + gap * (tags.length - 1)
  const lefts = widths.map((_, i) => cx - total / 2 + widths.slice(0, i).reduce((a, b) => a + b + gap, 0))
  return (
    <g className={`tags${dim ? ' tags--dim' : ''}`}>
      {tags.map((t, i) => {
        const w = widths[i]
        const left = lefts[i]
        return (
          <g key={t.text} className={`tag tag--${t.tone}`}>
            <rect x={left} y={y - 11} width={w} height={22} rx={11} />
            <text x={left + w / 2} y={y + 4} textAnchor="middle">
              {t.text}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function NodeIcon({ icon, x, y }: { icon: Icon; x: number; y: number }) {
  const paths: Record<Icon, string> = {
    band: 'M-9 -5h18a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4h-18a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4ZM-3 -5v10M3 -5v10',
    strap: 'M-13 2Q0 -10 13 2M-13 6Q0 -6 13 6M-3 -3h6',
    sensor: 'M-8 -7h16v14h-16ZM-4 1h8M0 -3v8',
    phone: 'M-6 -9h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2v-14a2 2 0 0 1 2-2ZM-2 -6h4',
    app: 'M-8 -8h16v16h-16ZM-4 -2h8M-4 2h5',
    cloud: 'M-6 6a6 6 0 0 1-1-11.9A7 7 0 0 1 6.5-3.5 4.8 4.8 0 0 1 6 6Z',
    api: 'M-4 -6-10 0l6 6M4 -6l6 6-6 6',
    heart: 'M0 7s-9-5.2-9-11a4.6 4.6 0 0 1 9-1.6A4.6 4.6 0 0 1 9-4c0 5.8-9 11-9 11Z',
  }
  return <path d={paths[icon]} transform={`translate(${x} ${y})`} className="node__icon" />
}

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}

/** Cited facts on who controls access to wearable data. Shown on the Privacy page. */
export function AccessFacts() {
  return (
  <div className="access">
    <ul className="access__grid">
      {FACTS.map((f) => (
        <li key={f.who} className="access__item">
          <h3 className="access__who">{f.who}</h3>
          <p className="access__text">{f.text}</p>
          <a className="access__src" href={f.href} target="_blank" rel="noreferrer">
            {f.source}
            <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
              <path
                d="M3 11 11 3M5 3h6v6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  </div>
  )
}
