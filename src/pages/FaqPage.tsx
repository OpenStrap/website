import Meta from '../Meta'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import * as Accordion from '@radix-ui/react-accordion'
import PageHead from '../PageHead'
import { LINKS } from '../links'
import { Reveal } from '../ui'
import './Pages.css'

// Answers are checked against OpenStrap/edge and analytics (Nov 2026). Re-check before editing.
const FAQ: { group: string; items: { q: string; a: ReactNode }[] }[] = [
  {
    group: 'The basics',
    items: [
      {
        q: 'Is OpenStrap really free?',
        a: 'Yes. There is no subscription and no paid tier, and every feature is included. The source code is public under the AGPL-3.0 licence.',
      },
      {
        q: 'Do I need an account?',
        a: 'No. The app never asks for an email or a login. It uses a random ID created on your phone.',
      },
      {
        q: 'Is it on the App Store or Google Play?',
        a: (
          <>
            Not yet. On iPhone, join the public beta through{' '}
            <a href={LINKS.testflight} target="_blank" rel="noreferrer">
              TestFlight
            </a>
            . On Android, install the APK from the{' '}
            <a href={LINKS.apk} target="_blank" rel="noreferrer">
              latest GitHub release
            </a>{' '}
            (Android 8.0 or later).
          </>
        ),
      },
    ],
  },
  {
    group: 'Devices',
    items: [
      {
        q: 'Which devices work?',
        a: (
          <>
            WHOOP 4.0, 5.0 and MG fitness bands, Polar H10 and any standard Bluetooth heart-rate strap, and the Mi Scale.
            Smart rings, smartwatches and more are in development. See <Link to="/devices">all devices</Link>.
          </>
        ),
      },
      {
        q: 'Do I still need the maker’s app or a membership?',
        a: 'No. OpenStrap talks to your device directly over Bluetooth. Keep the band away from the maker’s app, because reconnecting can install a firmware update that changes how it talks to OpenStrap. Some recent WHOOP 5.0 and MG firmware versions aren’t supported yet.',
      },
      {
        q: 'Can I use more than one device?',
        a: 'Yes. OpenStrap uses one wearable at a time, alongside heart-rate straps and measurement devices like a scale.',
      },
      {
        q: 'Does it work with Apple Health and Health Connect?',
        a: 'Yes, if you turn it on. OpenStrap can write heart rate, HRV, resting heart rate, breathing rate, sleep stages, steps, energy and workouts, and can read workouts and measurements from other apps.',
      },
    ],
  },
  {
    group: 'Data and accuracy',
    items: [
      {
        q: 'Where is my data stored?',
        a: (
          <>
            On your phone. Analysis happens on the device, and nothing is uploaded unless you turn a feature on. The{' '}
            <Link to="/privacy">privacy page</Link> lists every feature that uses the network.
          </>
        ),
      },
      {
        q: 'Will my numbers match WHOOP or Oura?',
        a: (
          <>
            No, and they aren’t meant to. OpenStrap uses its own methods, with their sources listed on the{' '}
            <Link to="/science">science page</Link>, so its scores are its own.
          </>
        ),
      },
      {
        q: 'Why doesn’t my recovery show yet?',
        a: 'Recovery compares each night with your own baseline, so it waits until it has 14 nights of your data. Until then the app tells you how many nights it still needs.',
      },
      {
        q: 'Is it a medical device?',
        a: 'No. Features like the illness early warning point out changes worth noticing. They don’t diagnose anything, so talk to a clinician about your health.',
      },
      {
        q: 'Can I export or delete my data?',
        a: 'Yes. Export daily metrics and heart rate as CSV, or the full database as one file that restores onto another phone. Delete everything from settings at any time.',
      },
    ],
  },
  {
    group: 'Getting involved',
    items: [
      {
        q: 'What is the AI coach?',
        a: 'An optional assistant that reads your daily metrics and answers questions. It stays off until you connect a provider with your own key, or a model running on your own computer.',
      },
      {
        q: 'How can I help?',
        a: (
          <>
            Report problems, test new devices, or contribute code. Start on the <Link to="/community">community page</Link>.
          </>
        ),
      },
    ],
  },
]

const slug = (g: string) => g.toLowerCase().replace(/[^a-z]+/g, '-')

export default function FaqPage() {
  return (
    <>
      <Meta title="FAQ" description="Answers about OpenStrap: price, accounts, supported devices, data, accuracy and getting involved." />
      <PageHead label="FAQ" title="Questions, answered plainly." intro="What OpenStrap is, what works with it, and what happens to your data." />
      <section className="sec" aria-label="Frequently asked questions">
        <div className="wrap faq">
          <nav className="faq__nav" aria-label="Topics">
            <ul>
              {FAQ.map((g) => (
                <li key={g.group}>
                  <a href={`#${slug(g.group)}`}>{g.group}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="faq__groups">
            {FAQ.map((g) => (
              <Reveal key={g.group} className="faq__group">
                <h2 id={slug(g.group)} className="faq__group-title">
                  {g.group}
                </h2>
                <Accordion.Root type="multiple" className="faq__list">
                  {g.items.map((it) => (
                    <Accordion.Item key={it.q} value={it.q} className="faq__item">
                      <Accordion.Header className="faq__h">
                        <Accordion.Trigger className="faq__q">
                          {it.q}
                          <span className="faq__icon" aria-hidden="true" />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="faq__a">
                        <p>{it.a}</p>
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
                </Accordion.Root>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
