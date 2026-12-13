import type { ReactNode } from 'react'
import { Link } from 'react-router'
import Meta from '../Meta'
import PageHead from '../PageHead'
import './Pages.css'

/*
 * Sources: the rows in PrivacyPage.tsx and OpenStrap/edge PRIVACY.md. Do not add a practice that is not in one of them.
 * Connected apps (Strava, Intervals.icu, weather, calendar, Hue) are deliberately absent until they ship.
 */
const UPDATED = 'November 24, 2026'

const P = ({ children }: { children: ReactNode }) => <p>{children}</p>

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'summary',
    title: 'Summary',
    body: (
      <>
        <P>
          OpenStrap Edge analyses and stores your health data on your phone. There is no account, and no server of ours
          receives your health data by default.
        </P>
        <ul>
          <li>Crash reports and usage counts are on by default and can be turned off. They carry no health data.</li>
          <li>Health data contribution is off until you opt in, and exists in GitHub builds only.</li>
          <li>The AI coach is off until you add your own provider.</li>
          <li>Apple Health and Health Connect writing is off until you turn it on.</li>
          <li>We do not sell your data.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'who',
    title: 'Who we are',
    body: (
      <>
        <P>
          OpenStrap is an independent, open-source project. “We” means the OpenStrap project and its contributors. We
          are not affiliated with, sponsored by, or endorsed by WHOOP, Inc. or any other wearable maker. The source code
          is public at github.com/OpenStrap/edge, so you can check what the app does.
        </P>
        <P>This policy covers the OpenStrap Edge app and this website. Effective {UPDATED}. Last updated {UPDATED}.</P>
      </>
    ),
  },
  {
    id: 'data',
    title: 'Data the app handles and where it lives',
    body: (
      <>
        <P>
          The app reads data from your paired wearable over Bluetooth and calculates your metrics on the phone. Your
          health data is analysed and stored on your device. Pairing, syncing, analysis and display work without a
          network connection.
        </P>
        <P>
          There is no account or login. The app identifies itself with a random install ID created on your phone, not
          with your name or email address.
        </P>
        <P>
          We do not operate a backend that receives your health data, except in the cases you switch on yourself that
          are described below: health data contribution, and an issue report that you choose to send with your
          database attached.
        </P>
      </>
    ),
  },
  {
    id: 'leaves',
    title: 'What can leave your phone, and when',
    body: (
      <>
        <P>
          Each item below uses the network only as described. The{' '}
          <Link to="/privacy">privacy page</Link> lists every feature with what it sends, where it goes and how to turn
          it off.
        </P>
        <h3>Crash reports and usage counts</h3>
        <P>
          On by default. The app sends crash reports, app performance and usage counts, tied to a random install ID
          rather than your name. This includes your phone model, OS and app version, and the band’s battery level and
          connection status. It does not include health data or personal information, and it is used only to fix
          technical problems. It goes to Firebase (Google) and OpenStrap’s server. Turn it off in Settings, under Crash
          reports, or with “Turn off” on the notice in Today.
        </P>
        <h3>Health data contribution</h3>
        <P>
          Off until you opt in, in Settings under Privacy, and available in GitHub builds only. When on, the app uploads
          a compressed copy of its entire on-device database, at most once a day, on Wi-Fi while charging. It is used
          to improve the app’s algorithms, and our server keeps only the most recent copy per device. Switching it off
          stops further uploads. It does not remove data already sent, and the app shows the date of the last upload.
        </P>
        <h3>AI coach</h3>
        <P>
          Off until you add a provider. When you do, your messages and the daily metrics the coach looks up go to the
          provider you chose with your own key, or to a local model on your network. GPS routes and raw sensor data
          are walled off from the coach. That provider’s own terms and privacy policy apply to what it receives.
        </P>
        <h3>Apple Health and Health Connect</h3>
        <P>
          Off until you turn it on. The app can write heart rate, HRV, resting heart rate, breathing rate, sleep
          stages, steps, energy and workouts to your phone’s own health store. Your device’s operating system controls
          it from there, not us. The app can also read from that store when you start an import by hand, and what it
          reads stays on your device.
        </P>
        <h3>Barcode food lookup</h3>
        <P>
          On, and only when you scan a barcode. The barcode number alone is sent to Open Food Facts, with nothing about
          you or your meals. Like any network request, it discloses your IP address to them. Turn it off in Settings
          under Privacy, or in the food log.
        </P>
        <h3>Route maps</h3>
        <P>
          While a route map is on screen, the app requests map tiles for the area you are viewing from CARTO. There is
          no switch for this other than not opening route maps. Your recorded route is stored on your phone and is not
          sent to us.
        </P>
        <h3>Issue reports</h3>
        <P>
          Nothing is sent until you tap Create ticket, and the screen lists what the report contains. Reports go to
          the OpenStrap issue tracker. Health data is attached only if you choose to include it.
        </P>
      </>
    ),
  },
  {
    id: 'third',
    title: 'Third-party services',
    body: (
      <>
        <P>
          Depending on the features you use, data reaches these services, each under its own terms and privacy
          practices: Firebase (Google) for crash reports and usage counts; the AI provider you choose; Apple Health or
          Health Connect on your phone; Open Food Facts for barcode lookup; and CARTO for map tiles. We do not send
          your health data to any advertising network.
        </P>
      </>
    ),
  },
  {
    id: 'basis',
    title: 'Legal basis and consent',
    body: (
      <>
        <P>
          Features that send health data off your phone (health data contribution, the AI coach, and including health
          data in an issue report) work only because you switch them on, and that choice is your consent. You can
          withdraw it at any time by switching the feature off. Crash reports and usage counts are on by default and
          carry no health data; you can turn them off at any time.
        </P>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Retention and deletion',
    body: (
      <>
        <P>
          Data on your phone stays until you delete it. The app can export your daily metrics and heart rate as CSV and
          the whole database as one file that restores on another phone. One “Delete everything” button removes
          everything the app has stored on the device, and uninstalling the app removes it too. Deletion cannot be
          undone, so export first if you want a copy.
        </P>
        <P>
          Deleting on the phone does not reach back into copies already sent. Data sent to Firebase, to an AI provider
          or to your phone’s health store is kept under those services’ own practices. For health data contribution, we
          keep only the most recent copy per device.
        </P>
      </>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights',
    body: (
      <>
        <P>
          You can access, correct and delete the data in the app yourself, and you can withdraw consent by switching a
          feature off. Depending on where you live, laws such as the GDPR or India’s Digital Personal Data Protection
          Act may also let you request access to, correction of or deletion of data about you, or object to its use.
          For data we hold about you, such as a contributed database or an issue report, contact us using the details
          below and include your install ID.
        </P>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <>
        <P>
          Keeping health data on your phone means there is no central store of it to breach. Your AI provider key and
          sign-in tokens are kept in the device keychain or keystore. Where the app sends data to a service, it goes
          over the network to that service’s own systems, which we do not control. No method of storage or transfer is
          completely secure.
        </P>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <>
        <P>
          OpenStrap is not directed at children under 13, or under 16 where local law sets that as the age of digital
          consent. We do not knowingly collect data from them.
        </P>
      </>
    ),
  },
  {
    id: 'transfers',
    title: 'International transfers',
    body: (
      <>
        <P>
          Crash reports and usage counts are handled by Firebase, a Google service, which may process data in
          countries other than yours. Other services listed above may do the same under their own terms.
        </P>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <>
        <P>
          If we change this policy, the new version will be posted here with an updated date.
        </P>
      </>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <>
        <P>Questions about this policy, or requests about data we hold:</P>
        <P>
          <a href="mailto:abdulsaheel81@gmail.com">abdulsaheel81@gmail.com</a>
        </P>
      </>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <Meta title="Privacy policy" description="The OpenStrap privacy policy: what the app handles, what can leave your phone, third-party services, retention and your rights." />
      <PageHead label="Privacy policy" title="Privacy policy" intro={<>Effective and last updated {UPDATED}.</>} />
      <section className="sec" aria-label="Privacy policy">
        <div className="wrap faq">
          <nav className="faq__nav" aria-label="Sections">
            <ul>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="policy">
            {SECTIONS.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
