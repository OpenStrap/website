import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router'
import hero from './assets/hero.webp'
import heroCut from './assets/hero-cut.webp'
import heroMobile from './assets/hero-mobile.webp'
import heroMobileCut from './assets/hero-mobile-cut.webp'
import strap from './assets/strap.webp'
import Nav from './Nav'
import Arrow from './Arrow'
import { EASE, LINKS } from './links'

const MOBILE = '(max-width: 720px)'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // The word drifts up faster than the photo, so the runner stays in front of it.
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', '-60%'])
  const uiY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])

  // Background and cutout get identical motion so they never drift apart.
  const photoMotion = {
    initial: { scale: 1.08 },
    animate: { scale: 1 },
    transition: { duration: 2.2, ease: EASE },
  }

  return (
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <motion.picture className="layer" {...photoMotion}>
        <source media={MOBILE} srcSet={heroMobile} />
        <img src={hero} alt="A runner mid-stride against a dusk sky, wearing a black fitness strap" />
      </motion.picture>

      {/* The giant word stays full-size behind the runner. */}
      <motion.div className="word" style={{ y: wordY }} aria-hidden="true">
        <Rise text="OWN" delay={0.35} />
        <Rise text="IT." delay={0.5} />
      </motion.div>

      <motion.picture className="layer layer--cut" {...photoMotion} aria-hidden="true">
        <source media={MOBILE} srcSet={heroMobileCut} />
        <img src={heroCut} alt="" />
      </motion.picture>

      <div className="shade" aria-hidden="true" />

      <Nav delay={0.7} />

      <motion.div className="ui" style={{ y: uiY }}>
        <FadeUp className="kicker" delay={0.9}>
          You bought it, now,
        </FadeUp>

        <div className="foot">
          <FadeUp className="pitch" delay={1.1}>
            <h1 id="hero-title" className="sr-only">
              You bought it, now, OWN IT.
            </h1>
            <p>
              A health app for the wearables you already own. No subscription. No fees. Private by default, computed on
              your phone.
            </p>
            <div className="ctas">
              <a className="orb-btn" href={LINKS.testflight} target="_blank" rel="noreferrer">
                Join the beta
                <span className="orb-btn__orb">
                  <Arrow />
                </span>
              </a>
              <a className="link" href={LINKS.github} target="_blank" rel="noreferrer">
                Read the code
                <Arrow />
              </a>
            </div>
          </FadeUp>

          <FadeUp className="card" delay={1.25}>
            <Link to="/devices">
              <img src={strap} alt="Close-up of a black fabric strap on a wrist" width="320" height="320" />
              <span className="card__body">
                <span>
                  Your band.
                  <br />
                  Your data.
                </span>
                <span className="card__go">
                  <Arrow />
                </span>
              </span>
            </Link>
          </FadeUp>
        </div>
      </motion.div>
    </section>
  )
}

/** Letters rise out of a mask, one after another. */
function Rise({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="word__part">
      {[...text].map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: '105%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1.2, delay: delay + i * 0.06, ease: EASE }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

function FadeUp({ className, delay, children }: { className: string; delay: number; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
