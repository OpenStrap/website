import { Link } from 'react-router'
import Arrow from '../Arrow'
import { AndroidLogo, AppleLogo } from '../Logos'
import { LINKS } from '../links'
import { Reveal } from '../ui'
import photo from '../assets/photo-download.webp'

/*
 * Closing call to action over a full-bleed dusk photo.
 */
const PHOTO = photo

export default function Download() {
  return (
    <section className="sec sec--night cta" aria-labelledby="cta-title">
      {PHOTO && <img className="cta__photo" src={PHOTO} alt="" width="1536" height="1024" loading="lazy" />}
      <div className="cta__shade" aria-hidden="true" />
      <Reveal className="wrap cta__inner">
        <p className="head__eyebrow">Public beta</p>
        <h2 id="cta-title" className="cta__title">
          Free on iPhone and Android.
        </h2>
        <p className="cta__sub">No account, no subscription. Pair your band and keep wearing it.</p>
        <div className="cta__actions">
          <a className="store" href={LINKS.testflight} target="_blank" rel="noreferrer">
            <AppleLogo />
            <span>
              <small>Join the beta on</small>
              TestFlight
            </span>
          </a>
          <a className="store" href={LINKS.apk} target="_blank" rel="noreferrer">
            <AndroidLogo />
            <span>
              <small>Download the</small>
              Android APK
            </span>
          </a>
        </div>
        <Link className="cta__more" to="/download" viewTransition>
          How to get started
          <Arrow />
        </Link>
      </Reveal>
    </section>
  )
}
