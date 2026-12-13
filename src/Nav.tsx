import { useState } from 'react'
import { motion } from 'motion/react'
import { Link, useLocation } from 'react-router'
import * as Dialog from '@radix-ui/react-dialog'
import mark from './assets/openstrap-mark.svg'
import Arrow from './Arrow'
import { EASE, LINKS } from './links'

const PAGES = [
  { to: '/devices', label: 'Devices' },
  { to: '/science', label: 'Science' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/blog', label: 'Blog' },
  { to: '/community', label: 'Community' },
  { to: '/faq', label: 'FAQ' },
]

// the mobile sheet also lists the home section that lives in the footer on desktop
const MORE = [{ to: '/#how', label: 'How it works' }]

/** Shared top nav: outlined pill links, the logo in a notch cut into the frame, and the app button. */
export default function Nav({ delay = 0.2 }: { delay?: number }) {
  // Desktop shows four pills: every page except the one you're on.
  const { pathname } = useLocation()
  const pills = PAGES.filter((p) => p.to !== pathname).slice(0, 4)
  return (
    <motion.header
      className="nav"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      <nav className="nav__links" aria-label="Primary">
        {pills.map((p) => (
          <Link key={p.to} to={p.to} viewTransition>
            {p.label}
          </Link>
        ))}
      </nav>
      <MobileMenu />

      {/* The page colour cuts into the frame; the logo lives in that notch. */}
      <div className="notch">
        <svg className="notch__shape" viewBox="0 0 340 64" aria-hidden="true">
          <path d="M0 0C28 0 38 6 50 22L70 48C79 60 88 64 104 64H236C252 64 261 60 270 48L290 22C302 6 312 0 340 0Z" />
        </svg>
        <Link className="brand" to="/" aria-label="OpenStrap home" viewTransition>
          <span className="brand__mark" style={{ maskImage: `url(${mark})`, WebkitMaskImage: `url(${mark})` }} />
          OpenStrap
        </Link>
      </div>

      <Link className="nav__cta" to="/download" viewTransition>
        Get the app
        <span className="nav__orb">
          <Arrow />
        </span>
      </Link>
    </motion.header>
  )
}

/** Phones and tablets: a full-height sheet with the pages, built on Radix Dialog (focus trap, Esc, scroll lock). */
function MobileMenu() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="menu-btn" aria-label="Open menu">
        <span />
        <span />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="sheet-overlay" />
        <Dialog.Content className="sheet" aria-describedby={undefined}>
          <div className="sheet__top">
            <Dialog.Title className="sheet__title">
              <span className="brand__mark" style={{ maskImage: `url(${mark})`, WebkitMaskImage: `url(${mark})` }} />
              OpenStrap
            </Dialog.Title>
            <Dialog.Close className="sheet__close" aria-label="Close menu">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 2l10 10M12 2 2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </Dialog.Close>
          </div>
          <nav className="sheet__links" aria-label="Pages">
            <Link to="/" onClick={() => setOpen(false)} viewTransition>
              Home
            </Link>
            {[...PAGES, ...MORE].map((p) => (
              <Link key={p.to} to={p.to} onClick={() => setOpen(false)} viewTransition>
                {p.label}
              </Link>
            ))}
          </nav>
          <div className="sheet__ctas">
            <Link className="orb-btn orb-btn--ink" to="/download" onClick={() => setOpen(false)} viewTransition>
              Get the app
              <span className="orb-btn__orb">
                <Arrow />
              </span>
            </Link>
            <a className="sheet__apk" href={LINKS.apk} target="_blank" rel="noreferrer">
              Android APK
              <Arrow />
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
