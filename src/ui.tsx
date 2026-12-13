import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { EASE } from './links'

/** Fade up 24px once, when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'header'
}) {
  const Comp = as === 'li' ? motion.li : as === 'header' ? motion.header : motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  )
}

/** Eyebrow, big centred title (wrap a muted second phrase in <span>), one line under it. */
export function Head({ eyebrow, title, sub, id }: { eyebrow: string; title: ReactNode; sub?: ReactNode; id: string }) {
  return (
    <Reveal as="header" className="head">
      <p className="head__eyebrow">{eyebrow}</p>
      <h2 id={id} className="head__title">
        {title}
      </h2>
      {sub && <p className="head__sub">{sub}</p>}
    </Reveal>
  )
}
