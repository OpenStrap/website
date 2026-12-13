import { Link } from 'react-router'
import Arrow from '../Arrow'
import { Head, Reveal } from '../ui'

/*
 * Verified with the edge code (Nov 2026): no account (random install ID), no paid tier,
 * and pair, sync and compute make no network calls. Opt-ins are off by default.
 */
const ZEROS = [
  { value: '$0', title: 'No subscription', body: 'No paid tier. Every feature is included.' },
  { value: '0', title: 'Accounts', body: 'No sign-up, no email. The app uses a random install ID.' },
  { value: '0', title: 'Servers in between', body: 'Pairing, syncing and scoring happen on your phone.' },
]

export default function NoSignup() {
  return (
    <section className="sec zeros" aria-labelledby="zeros-title">
      <div className="wrap">
        <Head
          id="zeros-title"
          eyebrow="Private by default"
          title={
            <>
              Nothing to sign up for. <span>Nothing to pay for.</span>
            </>
          }
        />
        <ul className="zeros__list">
          {ZEROS.map((z, i) => (
            <Reveal key={z.title} as="li" className="zeros__item" delay={i * 0.1}>
              <span className="zeros__value" aria-hidden="true">
                {z.value}
              </span>
              <h3 className="zeros__title">
                <span className="sr-only">{z.value} </span>
                {z.title}
              </h3>
              <p className="zeros__body">{z.body}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="zeros__foot" delay={0.2}>
          <p>Crash reports, the AI coach and Apple Health or Health Connect sync stay off until you turn them on.</p>
          <Link to="/privacy" viewTransition>
            What leaves your phone, and when
            <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
