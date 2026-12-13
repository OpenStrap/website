import { Link } from 'react-router'
import { useReducedMotion } from 'motion/react'
import Arrow from '../Arrow'
import { Head, Reveal } from '../ui'
import { REF, refHref } from '../refs'

/* Reference ids from src/refs.ts, with a plain-language topic for each chip. */
const ROW_A = [
  ['banister1991', 'Training impulse'],
  ['taskforce1996', 'HRV standards'],
  ['tanaka2001', 'Maximum heart rate'],
  ['lipponen2019', 'Beat correction'],
  ['laguna1998', 'Lomb–Scargle spectrum'],
  ['vanhees2015', 'Sleep from movement'],
  ['plews2013', 'HRV-guided training'],
  ['page1954', 'Change detection (CUSUM)'],
  ['nelson1979', 'Cosinor rhythm'],
]
const ROW_B = [
  ['morton1990', 'Fitness and fatigue'],
  ['banister1975', 'Fitness and fatigue'],
  ['webster1982', 'Wake detection'],
  ['cole1992', 'Wake detection'],
  ['kiviniemi2007', 'HRV-guided training'],
  ['karlen2013', 'Breathing rate'],
  ['baevsky2001', 'Stress index'],
  ['pimentel2017', 'Breathing rate'],
  ['rosenblum2024', 'Cycle tracking'],
]

export default function Methods() {
  const reduce = useReducedMotion()

  return (
    <section className="sec sec--night methods" aria-labelledby="methods-title">
      <div className="wrap">
        <Head
          id="methods-title"
          eyebrow="The science"
          title={
            <>
              Published methods. <span>Not a black box.</span>
            </>
          }
          sub="Every score is built from peer-reviewed research. When data is missing you see a dash, never a guess."
        />
      </div>

      <div className={`marquee${reduce ? ' is-still' : ''}`}>
        {[ROW_A, ROW_B].map((row, r) => (
          <div key={r} className={`marquee__row${r ? ' marquee__row--back' : ''}`}>
            {/* rendered twice so the loop is seamless; the copy is hidden from screen readers */}
            {[0, 1].map((copy) => (
              <ul key={copy} className="marquee__track" aria-hidden={copy === 1 || undefined}>
                {row.map(([id, topic]) => {
                  const href = refHref(id)
                  // the hidden copy is skipped by keyboard and screen readers
                  const body = (
                    <>
                      <span className="cite__ref">{REF[id].short}</span>
                      <span className="cite__topic">{topic}</span>
                    </>
                  )
                  return (
                    <li key={id}>
                      {href.startsWith('/') ? (
                        <Link className="cite" to={href} viewTransition tabIndex={copy ? -1 : undefined}>
                          {body}
                        </Link>
                      ) : (
                        <a className="cite" href={href} target="_blank" rel="noreferrer" tabIndex={copy ? -1 : undefined}>
                          {body}
                        </a>
                      )}
                    </li>
                  )
                })}
              </ul>
            ))}
          </div>
        ))}
      </div>

      <Reveal className="wrap methods__foot">
        <Link className="btn" to="/science" viewTransition>
          How each score works
          <Arrow />
        </Link>
      </Reveal>
    </section>
  )
}
