import Meta from '../Meta'
import PageHead from '../PageHead'
import headPrivacy from '../assets/header-privacy.webp'
import { AccessFacts } from '../HowItWorks'
import { Link } from 'react-router'
import { Head, Reveal } from '../ui'
import { PrivateSketch } from '../Sketches'
import './Pages.css'

/*
 * Every row here was checked against OpenStrap/edge in Nov 2026 (app_state.dart, telemetry/,
 * off_lookup.dart, coach/, health_export.dart, pubspec map tiles). Re-check before editing.
 */
const LEAVES: { feature: string; sends: string; to: string; when: string; off: string }[] = [
  {
    feature: 'Crash reports',
    sends: 'Crash reports, app performance and usage counts, tied to a random install ID rather than your name. No health data or personal information. Includes phone model, OS and app version, plus the band’s battery level and connection status. Used only to fix technical problems.',
    to: 'Firebase (Google) and OpenStrap’s server',
    when: 'On by default',
    off: 'Settings › Crash reports, or “Turn off” on the notice in Today',
  },
  {
    feature: 'Health data contribution',
    sends: 'A copy of your on-device database, at most once a day, on Wi-Fi while charging',
    to: 'OpenStrap research',
    when: 'Off until you opt in (GitHub builds only)',
    off: 'Settings › Privacy',
  },
  {
    feature: 'AI coach',
    sends: 'Your messages and the daily metrics it looks up. GPS routes and raw sensor data are walled off.',
    to: 'The provider you choose with your own key, or a local model on your network',
    when: 'Off until you add a provider',
    off: 'Remove the provider in the coach settings',
  },
  {
    feature: 'Apple Health and Health Connect',
    sends: 'Heart rate, HRV, resting heart rate, breathing rate, sleep stages, steps, energy and workouts',
    to: 'Your phone’s own health store',
    when: 'Off until you turn it on',
    off: 'Settings',
  },
  {
    feature: 'Barcode food lookup',
    sends: 'Only the barcode you scan',
    to: 'Open Food Facts',
    when: 'On, and only when you scan a barcode',
    off: 'Settings › Privacy, or in the food log',
  },
  {
    feature: 'Route maps',
    sends: 'Requests for the map tiles of the area you are viewing',
    to: 'CARTO map tiles',
    when: 'Only while a route map is on screen',
    off: 'Don’t open route maps',
  },
  {
    feature: 'Report an issue',
    sends: 'Only what you choose to attach',
    to: 'OpenStrap issue tracker',
    when: 'Only when you tap Create ticket',
    off: 'Nothing to turn off',
  },
]

export default function PrivacyPage() {
  return (
    <>
      <Meta title="Privacy" description="OpenStrap analyses your health data on your phone. Every feature that uses the network, what it sends and how to turn it off." />
      <PageHead
        photo={headPrivacy}
        label="Privacy"
        title="Your health data stays on your phone."
        intro="No account and no cloud in between. Here is exactly what can leave, and when."
      />

      <section className="sec" aria-labelledby="stays-title">
        <div className="wrap">
          <Head
            id="stays-title"
            eyebrow="By design"
            title={
              <>
                Nothing to sign up for. <span>Nothing locked in.</span>
              </>
            }
          />
          <div className="duo">
            <Reveal className="duo__card duo__card--night">
              <div className="duo__art">
                <PrivateSketch />
              </div>
              <h3>No account, no login.</h3>
              <p>
                The app identifies itself with a random ID made on your phone. Pairing, syncing, analysis and display all
                work without a network connection.
              </p>
            </Reveal>
            <Reveal className="duo__card" delay={0.08}>
              <ul className="tokens" aria-hidden="true">
                <li>CSV</li>
                <li>.db</li>
                <li className="tokens__danger">Delete everything</li>
              </ul>
              <h3>Take it with you, or wipe it.</h3>
              <p>
                Export daily metrics and heart rate as CSV, or the whole database as one file that restores on another
                phone. One button deletes everything the app has stored.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="sec sec--night" aria-labelledby="leaves-title">
        <div className="wrap">
          <Head
            id="leaves-title"
            eyebrow="What can leave your phone"
            title={
              <>
                Every connection. <span>Listed.</span>
              </>
            }
            sub={
              <>
                These are all the features that use the network: what each sends, where, and how to switch it off. For
                the full policy, see the <Link to="/privacy-policy">privacy policy</Link>.
              </>
            }
          />
          <ul className="conn">
            {LEAVES.map((r, i) => {
              // green: off by default; amber: on by default; plain: only when you act
              const tone = r.when.startsWith('Off') ? 'off' : r.when.startsWith('On') ? 'on' : 'act'
              return (
                <Reveal key={r.feature} as="li" className="conn__row" delay={Math.min(i * 0.04, 0.2)}>
                  <div className="conn__head">
                    <h3>{r.feature}</h3>
                    <span className={`conn__default conn__default--${tone}`}>{r.when}</span>
                  </div>
                  <dl className="conn__facts">
                    <div>
                      <dt>Sends</dt>
                      <dd>{r.sends}</dd>
                    </div>
                    <div>
                      <dt>To</dt>
                      <dd>{r.to}</dd>
                    </div>
                    <div>
                      <dt>Turn it off</dt>
                      <dd>{r.off}</dd>
                    </div>
                  </dl>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="access-title">
        <div className="wrap">
          <Head
            id="access-title"
            eyebrow="Why it matters"
            title={
              <>
                Who controls access <span>today.</span>
              </>
            }
            sub="Each fact links to the company’s own page."
          />
          <AccessFacts />
        </div>
      </section>
    </>
  )
}
