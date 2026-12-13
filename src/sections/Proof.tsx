import Arrow from '../Arrow'
import { Reveal } from '../ui'

/*
 * Right under the hero: is it legit, and does it work with mine.
 * Hackaday's headline was checked on the page (Nov 2026). Adafruit's page blocks reads, so only its name is shown.
 * Device names are plain text: no maker logos.
 */
const PRESS = [
  { outlet: 'Hackaday', href: 'https://hackaday.com/2026/07/15/making-a-locked-down-wearable-work-without-a-subscription/' },
  { outlet: 'Adafruit', href: 'https://blog.adafruit.com/2026/07/15/openstrap-edge-makes-a-whoop-4-0-band-useful-without-a-subscription/' },
]

const WORKS_WITH = ['WHOOP 4.0 · 5.0 · MG', 'Polar H10', 'Any Bluetooth heart-rate strap', 'Mi Scale']

export default function Proof() {
  return (
    <section className="proof" aria-label="Press and supported devices">
      <Reveal className="proof__row">
        <p className="proof__label">Featured on</p>
        <ul className="proof__press">
          {PRESS.map((p) => (
            <li key={p.outlet}>
              <a href={p.href} target="_blank" rel="noreferrer">
                {p.outlet}
                <Arrow size={14} />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="proof__row" delay={0.08}>
        <p className="proof__label">Works with</p>
        <ul className="proof__devices">
          {WORKS_WITH.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
