import { Link } from 'react-router'
import mark from './assets/openstrap-mark.svg'
import { LINKS } from './links'
import Social from './Social'

const COLUMNS: { title: string; links: { label: string; to?: string; href?: string }[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'How it works', to: '/#how' },
      { label: 'Devices', to: '/devices' },
      { label: 'Science', to: '/science' },
      { label: 'Privacy', to: '/privacy' },
      { label: 'Privacy policy', to: '/privacy-policy' },
      { label: 'Community', to: '/community' },
      { label: 'Blog', to: '/blog' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
  {
    title: 'Get the app',
    links: [
      { label: 'Download', to: '/download' },
      { label: 'iPhone (TestFlight)', href: LINKS.testflight },
      { label: 'Android (APK)', href: LINKS.apk },
    ],
  },
  {
    title: 'Open source',
    links: [
      { label: 'GitHub', href: LINKS.github },
      { label: 'Contributing', href: LINKS.contributing },
      { label: 'Discord', href: LINKS.discord },
      { label: 'r/OpenStrap', href: LINKS.reddit },
      { label: 'Support the project', to: '/community#support' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Link className="footer__logo" to="/" aria-label="OpenStrap home">
            <span className="footer__mark" style={{ maskImage: `url(${mark})`, WebkitMaskImage: `url(${mark})` }} />
            OpenStrap
          </Link>
          <p>A free, open-source health app for the wearables you already own.</p>
          <Social />
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} className="footer__col" aria-label={col.title}>
            <p className="footer__title">{col.title}</p>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.to ? (
                    <Link to={l.to} viewTransition>
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer__legal">
        <p>
          OpenStrap is not a medical device. It is not intended to diagnose, treat or prevent any condition. Talk to a
          clinician about your health.
        </p>
        <p>
          WHOOP, Polar, Mi, Oura, Garmin, Pebble, Ultrahuman, Colmi, Coros, Bevel, iPhone and Apple Health are trademarks
          of their respective owners. Android is a trademark of Google LLC. OpenStrap is not affiliated with or endorsed
          by any of them. Source code licensed under AGPL-3.0.
        </p>
      </div>
      <p className="footer__word" aria-hidden="true">
        OpenStrap
      </p>
    </footer>
  )
}
