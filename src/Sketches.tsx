import { useId, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

/*
 * White hand-drawn line illustrations. Each one draws itself in when scrolled into view,
 * then keeps a light "boil" (the line wobble of hand-drawn animation) via an SVG
 * displacement filter. Reduced motion turns both off.
 */

const EASE = [0.22, 1, 0.36, 1] as const
const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.3, delay: 0.15 * i, ease: EASE }, opacity: { duration: 0.2, delay: 0.15 * i } },
  }),
}
const fade = {
  hidden: { opacity: 0 },
  show: (i = 0) => ({ opacity: 1, transition: { duration: 0.6, delay: 0.15 * i + 0.6 } }),
}

function Sketch({
  children,
  label,
  viewBox = '0 0 240 160',
  className = 'sketch',
}: {
  children: ReactNode
  label: string
  viewBox?: string
  className?: string
}) {
  const id = useId().replace(/:/g, '')
  const reduce = useReducedMotion()
  return (
    <motion.svg
      className={className}
      viewBox={viewBox}
      role="img"
      aria-label={label}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <filter id={`boil-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="1">
            {!reduce && (
              <animate attributeName="seed" values="1;2;3;4;5" dur="0.75s" calcMode="discrete" repeatCount="indefinite" />
            )}
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="2.6" />
        </filter>
      </defs>
      <g filter={`url(#boil-${id})`}>{children}</g>
    </motion.svg>
  )
}

/** Free: a price tag with $0 on it, swinging gently from its string. */
export function FreeSketch() {
  return (
    <Sketch label="A price tag showing zero dollars">
      <motion.path variants={draw} custom={0} d="M171 80C198 80 204 44 226 36" />
      <g className="swing">
        <motion.path variants={draw} custom={0} d="M70 50H150L190 80L150 110H70Q62 110 62 102V58Q62 50 70 50Z" />
        <motion.circle variants={draw} custom={1} cx="165" cy="80" r="6" />
        <motion.path variants={draw} custom={2} d="M88 66C80 63 76 74 84 78C92 82 90 94 81 92M85 60V98" />
        <motion.ellipse variants={draw} custom={2} cx="114" cy="80" rx="14" ry="19" />
      </g>
    </Sketch>
  )
}

/** Private: a phone with a heartbeat inside, a lock, and a broken line to the cloud. */
export function PrivateSketch() {
  return (
    <Sketch label="A phone keeping heart data inside, with the connection to the cloud cut">
      <motion.rect variants={draw} custom={0} x="44" y="20" width="68" height="120" rx="13" />
      <motion.path variants={draw} custom={0} d="M70 31H86" />
      <motion.path variants={draw} custom={1} d="M52 78H64L69 68L75 92L82 58L88 78H104" />
      <motion.rect variants={draw} custom={2} x="68" y="106" width="20" height="16" rx="3" />
      <motion.path variants={draw} custom={2} d="M72 106V101A6 6 0 0 1 84 101V106" />
      <motion.path
        variants={draw}
        custom={1}
        d="M168 76C156 76 153 61 166 58C168 45 188 43 192 56C205 52 214 66 204 75C202 76 200 76 198 76Z"
      />
      <motion.path variants={fade} custom={1} className="dash" d="M118 78C130 77 138 77 152 76" />
      <motion.path variants={draw} custom={3} d="M131 68L141 80M141 68L131 80" />
    </Sketch>
  )
}

/** Open source: a page of code with a magnifying glass reading across it. */
export function OpenSketch() {
  return (
    <Sketch label="A page of code being read through a magnifying glass">
      <motion.path variants={draw} custom={0} d="M62 22H138L158 42V138H62Z" />
      <motion.path variants={draw} custom={0} d="M138 22V42H158" />
      <motion.path variants={draw} custom={1} d="M76 58L68 66L76 74" />
      <motion.path variants={draw} custom={1} d="M86 58H130M86 74H144M76 90H120M76 106H138M76 122H110" />
      <g className="scan">
        <motion.circle variants={draw} custom={2} cx="150" cy="96" r="20" />
        <motion.path variants={draw} custom={3} d="M165 111L186 132" />
      </g>
    </Sketch>
  )
}

/** Devices: a strap, a ring, a chest strap and a small band, all linked to one phone. */
export function DevicesSketch() {
  return (
    <Sketch label="Different wearables connecting to one phone">
      <motion.rect variants={draw} custom={0} x="100" y="46" width="40" height="72" rx="9" />
      <motion.path variants={draw} custom={0} d="M114 54H126" />
      <motion.ellipse variants={draw} custom={1} cx="40" cy="44" rx="23" ry="14" />
      <motion.ellipse variants={draw} custom={1} cx="40" cy="44" rx="16" ry="8.5" />
      <motion.circle variants={draw} custom={1} cx="202" cy="40" r="15" />
      <motion.circle variants={draw} custom={1} cx="202" cy="40" r="10" />
      <motion.path variants={draw} custom={2} d="M14 124Q48 104 84 124M14 134Q48 114 84 134" />
      <motion.rect variants={draw} custom={2} x="176" y="114" width="44" height="22" rx="11" />
      <motion.path variants={fade} custom={2} className="dash" d="M62 52L100 70" />
      <motion.path variants={fade} custom={2} className="dash" d="M187 46L140 68" />
      <motion.path variants={fade} custom={3} className="dash" d="M68 118L100 104" />
      <motion.path variants={fade} custom={3} className="dash" d="M176 120L140 104" />
    </Sketch>
  )
}


