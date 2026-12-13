import Meta from '../Meta'
import PageHead from '../PageHead'
import headDownload from '../assets/header-download.webp'
import { AndroidLogo, AppleLogo } from '../Logos'
import community from '../community.json'
import shotSleep from '../assets/app-sleep.webp'
import shotSteps from '../assets/app-steps.webp'
import { LINKS } from '../links'
import { Head, Reveal } from '../ui'
import './Pages.css'

const day = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))

// Steps checked against edge (pairing warning, 14-night recovery baseline). Android floor: minSdk 26.
const STEPS = [
  {
    title: 'Install the app',
    body: 'On iPhone, join the beta in Apple’s TestFlight app. On Android, open the APK you downloaded and allow the install.',
  },
  {
    title: 'Pair your device',
    body: 'Open OpenStrap and connect over Bluetooth. Keep the band away from the maker’s app, which can install firmware OpenStrap doesn’t support yet.',
  },
  {
    title: 'Wear it as usual',
    body: 'The app syncs on its own. Recovery appears once it has 14 nights of your data to compare against.',
  },
]

export default function DownloadPage() {
  const { release } = community
  return (
    <>
      <Meta title="Download" description="Get OpenStrap free on iPhone through TestFlight or on Android as an APK." />
      <PageHead
        photo={headDownload}
        label="Download"
        title="Free on iPhone and Android."
        intro="Public beta. Install it, pair your device, keep wearing it."
      />

      <section className="sec" aria-label="Choose your platform">
        <div className="wrap platforms">
          <Reveal className="platform-card">
            <div className="platform-card__text">
              <p className="platform-card__os">
                <AppleLogo />
                iPhone
              </p>
              <h2 className="platform-card__title">Public beta on TestFlight.</h2>
              <p className="platform-card__body">Install Apple’s free TestFlight app, then join the beta with one tap.</p>
              <a className="store" href={LINKS.testflight} target="_blank" rel="noreferrer">
                <AppleLogo />
                <span>
                  <small>Join the beta on</small>
                  TestFlight
                </span>
              </a>
            </div>
            <div className="platform-card__phone phone">
              <img src={shotSleep} alt="OpenStrap sleep screen" width="600" height="1300" loading="lazy" />
            </div>
          </Reveal>

          <Reveal className="platform-card" delay={0.08}>
            <div className="platform-card__text">
              <p className="platform-card__os">
                <AndroidLogo />
                Android
              </p>
              <h2 className="platform-card__title">APK from GitHub.</h2>
              <p className="platform-card__body">
                Android 8.0 or later. Latest release {release.tag}, published {day(release.date)}.
              </p>
              <a className="store" href={LINKS.apk} target="_blank" rel="noreferrer">
                <AndroidLogo />
                <span>
                  <small>Download</small>
                  {release.tag} APK
                </span>
              </a>
            </div>
            <div className="platform-card__phone phone">
              <img src={shotSteps} alt="OpenStrap steps screen with today’s count and your normal range" width="600" height="1300" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec sec--night" aria-labelledby="steps-title">
        <div className="wrap">
          <Head
            id="steps-title"
            eyebrow="Getting started"
            title={
              <>
                Three steps. <span>Then just wear it.</span>
              </>
            }
          />
          <ol className="numbered">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} as="li" className="numbered__item" delay={i * 0.08}>
                <span className="numbered__num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
