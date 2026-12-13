import { Link } from 'react-router'
import Arrow from './Arrow'
import { Head, Reveal } from './ui'
import photoBand from './assets/device-band.webp'
import photoStrap from './assets/device-strap.webp'
import photoScale from './assets/device-scale.webp'
import photoRing from './assets/device-ring.webp'
import photoArmband from './assets/device-armband.webp'
import photoWatch from './assets/device-watch.webp'
import photoSlimband from './assets/device-slimband.webp'
import photoThermometer from './assets/device-thermometer.webp'
import './Devices.css'


/*
 * Supported devices. "Supported" and "Under development" are set by the project owner.
 * The under-development list mirrors the device families already in the protocol code.
 *
 * Photos are generic, unbranded devices (generated), not any maker's product.
 */
type Supported = {
  category: string
  brands: { brand: string; models: string }[]
  note?: string
  photo: string
  alt: string
}

const SUPPORTED: Supported[] = [
  {
    category: 'Fitness bands',
    brands: [{ brand: 'WHOOP', models: '4.0 · 5.0 · MG' }],
    note: 'Some recent 5.0 and MG firmware versions aren’t supported yet.',
    photo: photoBand,
    alt: 'A black woven fitness band with a small sensor module',
  },
  {
    category: 'Chest straps',
    brands: [
      { brand: 'Polar', models: 'H10' },
      { brand: 'Any Bluetooth heart-rate strap', models: '0x180D' },
    ],
    photo: photoStrap,
    alt: 'A black heart-rate chest strap with a sensor module in the centre',
  },
  {
    category: 'Weighing scales',
    brands: [{ brand: 'Mi', models: 'Scale' }],
    photo: photoScale,
    alt: 'A white smart bathroom scale with four metal sensor pads',
  },
]

/* Photos for these are generic, unbranded renders. Add one per category as it arrives. */
const IN_DEVELOPMENT: { category: string; brands: string[]; photo?: string }[] = [
  { category: 'Smart rings', brands: ['Oura', 'Ultrahuman', 'Colmi'], photo: photoRing },
  { category: 'Smartwatches', brands: ['Garmin', 'Pebble', 'Coros'], photo: photoWatch },
  { category: 'Fitness bands', brands: ['Mi Band'], photo: photoSlimband },
  { category: 'Arm sensors', brands: ['Polar Verity Sense', 'Polar OH1'], photo: photoArmband },
  { category: 'Thermometers', brands: ['Bluetooth thermometers'], photo: photoThermometer },
]

// Verified against edge code: whoop_firmware_warning.dart, oura.dart, miband_link.dart, records.dart raw_archive.
const BEFORE_YOU_PAIR = [
  {
    title: 'Keep the band away from the maker’s app',
    body: 'Reconnecting a band to its official app can install a firmware update that changes how it talks to OpenStrap.',
  },
  {
    title: 'Some devices pair only once',
    body: 'Oura rings and Mi Bands accept a single pairing, so they have to be reset or unpaired from the maker’s app first.',
  },
  {
    title: 'Updates can pause support',
    body: 'When a maker changes its firmware, support can stop until the community catches up. Data the app can’t read yet is kept, not deleted.',
  },
]

export default function Devices({ variant }: { variant: 'teaser' | 'full' }) {
  const full = variant === 'full'
  return (
    <>
      <section className="sec devices-sec" id="devices" aria-labelledby="devices-title">
        <div className="wrap">
          <Head
            id="devices-title"
            eyebrow={full ? 'Supported today' : 'Supported devices'}
            title={full ? <>Tested on real hardware.</> : <>Works with what you already wear.</>}
            sub="One wearable at a time, plus heart-rate straps and a scale."
          />

          <ul className="dev-grid">
            {SUPPORTED.map((d, i) => (
              <Reveal key={d.category} as="li" className="dev" delay={i * 0.08}>
                <div className="dev__media">
                  <img src={d.photo} alt={d.alt} width="1536" height="1024" loading="lazy" />
                </div>
                <div className="dev__text">
                  <h3 className="dev__name">{d.category}</h3>
                  <p className="dev__models">{d.brands.map((b) => `${b.brand} ${b.models}`).join(' · ')}</p>
                  {d.note && <p className="dev__note">{d.note}</p>}
                </div>
              </Reveal>
            ))}
          </ul>

          {!full && (
            <Reveal className="soon" delay={0.1}>
              <p className="dev__status">
                <span className="dot dot--dev" aria-hidden="true" />
                In development
              </p>
              <ul className="soon__list" aria-label="Devices in development">
                {IN_DEVELOPMENT.flatMap((d) => d.brands).map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <Link className="btn btn--ghost" to="/devices" viewTransition>
                See all devices
                <Arrow />
              </Link>
            </Reveal>
          )}

          <p className="dev-legal">
            Device images are illustrations and do not depict any brand’s actual products. Product names are trademarks
            of their owners; OpenStrap is not affiliated with them.
          </p>
        </div>
      </section>

      {full && (
        <section className="sec sec--night" aria-labelledby="next-title">
          <div className="wrap">
            <Head
              id="next-title"
              eyebrow="In development"
              title={
                <>
                  More devices. <span>Built in the open.</span>
                </>
              }
              sub="The community supports these on a best-effort basis. Each one moves to Supported once it has been tested on real hardware."
            />
            <ul className="next-grid">
              {IN_DEVELOPMENT.map((d, i) => (
                <Reveal key={d.category} as="li" className="next-card" delay={i * 0.06}>
                  <div className="next-card__media">
                    {d.photo && <img src={d.photo} alt="" width="1536" height="1024" loading="lazy" />}
                  </div>
                  <p className="dev__status">
                    <span className="dot dot--dev" aria-hidden="true" />
                    In development
                  </p>
                  <h3 className="next-card__name">{d.category}</h3>
                  <p className="next-card__brands">{d.brands.join(' · ')}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {full && (
        <section className="sec" aria-labelledby="pair-title">
          <div className="wrap">
            <Head
              id="pair-title"
              eyebrow="Before you pair"
              title={
                <>
                  Three things to know. <span>Then pair.</span>
                </>
              }
            />
            <ol className="numbered">
              {BEFORE_YOU_PAIR.map((p, i) => (
                <Reveal key={p.title} as="li" className="numbered__item" delay={i * 0.08}>
                  <span className="numbered__num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  )
}
