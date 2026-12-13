import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { Head, Reveal } from '../ui'
import shotWorkout from '../assets/app-workout.webp'
import shotSleep from '../assets/app-sleep.webp'
import shotHealth from '../assets/app-health.webp'
import shotHeart from '../assets/app-heart-rate.webp'
import shotWellness from '../assets/app-wellness.webp'

/*
 * The product is the visual: five real screens from the app (iPhone captures, Aug 2026),
 * fanned out as you scroll. The Home screen is left out on purpose: its three score rings
 * are too close to another maker's trade dress for marketing use.
 */
const SHOTS = [
  { src: shotWorkout, alt: 'Workout screen with suggested activities and this week’s training' },
  { src: shotSleep, alt: 'Sleep screen with 9 hours 7 minutes of sleep and stages through the night' },
  { src: shotHealth, alt: 'Health overview with resting heart rate, HRV, sleep, stress and respiratory rate' },
  { src: shotHeart, alt: 'Resting heart rate with a live reading and your normal range' },
  { src: shotWellness, alt: 'Wellness screen with tonight’s sleep need and suggested bedtime' },
]
// offset from the centre phone, in phone widths; rotation in degrees
const FAN = [
  { x: -2.05, r: -12, s: 0.86 },
  { x: -1.08, r: -6, s: 0.94 },
  { x: 0, r: 0, s: 1 },
  { x: 1.08, r: 6, s: 0.94 },
  { x: 2.05, r: 12, s: 0.86 },
]

const POINTS = [
  { title: 'Sleep', body: 'Stages, timing and how regular your nights are.' },
  { title: 'Recovery', body: 'From your overnight HRV, once it has 14 nights to learn from.' },
  { title: 'Heart', body: 'Resting rate, HRV and a live reading from your band.' },
]

export default function AppShowcase() {
  const stage = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'center center'] })
  // the side phones start tucked behind the middle one and fan out
  const spread = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.12, 1])

  return (
    <section className="sec sec--night showcase" aria-labelledby="showcase-title">
      <div className="wrap">
        <Head
          id="showcase-title"
          eyebrow="OpenStrap Edge"
          title={
            <>
              Everything your band measures. <span>On your phone.</span>
            </>
          }
          sub="Sleep, recovery, training and heart rate, computed on the device with nothing to sign up for."
        />

        <div className="fan" ref={stage}>
          {SHOTS.map((shot, i) => (
            <FanPhone key={shot.src} shot={shot} pos={FAN[i]} spread={spread} />
          ))}
          <div className="fan__glow" aria-hidden="true" />
        </div>

        <ul className="points">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} as="li" className="points__item" delay={i * 0.08}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FanPhone({
  shot,
  pos,
  spread,
}: {
  shot: (typeof SHOTS)[number]
  pos: (typeof FAN)[number]
  spread: MotionValue<number>
}) {
  const x = useTransform(spread, (t) => `${pos.x * 100 * t}%`)
  const rotate = useTransform(spread, (t) => pos.r * t)
  const centre = pos.x === 0
  return (
    <motion.div
      className={`fan__phone${centre ? ' fan__phone--main' : ' fan__phone--side'}${Math.abs(pos.x) > 1.5 ? ' fan__phone--outer' : ''}`}
      style={centre ? undefined : { x, rotate, scale: pos.s }}
    >
      <div className="phone">
        <img src={shot.src} alt={shot.alt} width="600" height="1300" loading="lazy" />
      </div>
    </motion.div>
  )
}
