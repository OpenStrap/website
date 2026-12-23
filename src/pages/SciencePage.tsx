import Meta from '../Meta'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import PageHead from '../PageHead'
import headScience from '../assets/header-science.webp'
import { Head, Reveal } from '../ui'
import Arrow from '../Arrow'
import { EASE } from '../links'
import { REF, REFS } from '../refs'
import './Pages.css'

/*
 * Every method and citation here is taken from the comments in OpenStrap/analytics
 * (lib/src/onehz/...) and what edge actually calls, checked in Dec 2026. Re-check before editing.
 * The illness flag is a plain Page CUSUM; the code no longer cites Alavi 2022 / Mishra 2020.
 * Recovery is readinessComposite (our own weights), not the Plews lnRMSSD score.
 */

const author = (id: string) => REF[id].short.replace(/ \d{4}$/, '')
const sameAuthor = (a: string, b: string) => author(a) === author(b)

/** `note` renders before the linked references (e.g. "after"), or alone when a method has no paper. */
const METHODS: { metric: string; methods: { name: string; refs?: string[]; note?: string }[] }[] = [
  {
    metric: 'Strain and training load',
    methods: [
      { name: 'Training impulse (TRIMP)', refs: ['banister1991', 'morton1990'] },
      { name: 'The 0 to 21 strain scale', note: 'our own rule' },
      { name: 'Fitness and fatigue model', refs: ['banister1975'] },
      { name: 'Maximum heart rate', refs: ['tanaka2001'] },
    ],
  },
  {
    metric: 'Heart rate variability',
    methods: [
      { name: 'RMSSD and SDNN', refs: ['taskforce1996'] },
      { name: 'Beat artefact correction', refs: ['lipponen2019'] },
      { name: 'Frequency analysis (Lomb–Scargle)', refs: ['laguna1998'] },
    ],
  },
  {
    metric: 'Sleep',
    methods: [
      { name: 'Movement and in-bed detection', refs: ['vanhees2013', 'vanhees2015', 'vanhees2018'] },
      { name: 'Wake rules', refs: ['webster1982', 'cole1992'] },
      { name: 'Light, deep and REM stages (estimate)', note: 'our own weights, after', refs: ['fonseca2015'] },
      { name: 'Sleep cycles', note: 'an EEG method, adapted here to heart rhythm, after', refs: ['rosenblum2024'] },
    ],
  },
  {
    metric: 'Recovery',
    methods: [
      { name: 'HRV, resting heart rate, breathing and skin temperature', note: 'weighted by our own rule' },
      { name: 'Compared with your own baseline', note: 'median and spread of at least 14 nights' },
    ],
  },
  {
    metric: 'Breathing',
    methods: [
      { name: 'Respiratory rate from heart rhythm', refs: ['welch1967', 'laguna1998'] },
      { name: 'Agreement check across the night', note: 'our own rule' },
    ],
  },
  {
    metric: 'Stress, illness and rhythm',
    methods: [
      { name: 'Stress index', refs: ['baevsky2001'] },
      { name: 'Illness early warning (CUSUM)', refs: ['page1954'] },
      { name: 'Daily rhythm (cosinor)', refs: ['nelson1979'] },
    ],
  },
]

const TIERS = [
  {
    name: 'Measured',
    text: 'Read directly from the sensor or defined exactly, like heart rate.',
  },
  {
    name: 'High confidence',
    text: 'Strong published support for this signal, like overnight HRV and resting heart rate.',
  },
  {
    name: 'Estimate',
    text: 'A published method applied to a wrist sensor, like sleep stages, strain and recovery. Useful for trends, not lab-grade.',
  },
  {
    name: 'Relative',
    text: 'Direction only, never an absolute value. Skin temperature and blood-oxygen dips are shown this way.',
  },
]

export default function SciencePage() {
  return (
    <>
      <Meta title="Science" description="The methods behind OpenStrap metrics, their sources, and how the app shows its confidence." />
      <PageHead
        photo={headScience}
        label="Science"
        title="Published methods. Honest numbers."
        intro="Built on published research, with our own rules marked. Computed on your phone."
      />

      <section className="sec" aria-labelledby="methods-title">
        <div className="wrap">
          <Head
            id="methods-title"
            eyebrow="Methods"
            title={
              <>
                What each score is built on. <span>Sources in the code.</span>
              </>
            }
            sub="No guessing at another company’s formula. Anyone can check the method behind a number."
          />
          <ul className="metric-grid">
            {METHODS.map((m, i) => (
              <Reveal key={m.metric} as="li" className="metric" delay={(i % 3) * 0.06}>
                <h3 className="metric__name">{m.metric}</h3>
                <ul className="metric__list">
                  {m.methods.map((x) => (
                    <li key={x.name}>
                      <span className="metric__method">{x.name}</span>
                      <span className="metric__cite">
                        {x.note}
                        {x.note && x.refs && ' '}
                        {x.refs?.map((id, k) => (
                          <span key={id}>
                            {k > 0 && (sameAuthor(x.refs![k - 1], id) ? ', ' : '; ')}
                            <Link to={{ hash: `ref-${id}` }} className="metric__ref">
                              {k > 0 && sameAuthor(x.refs![k - 1], id) ? REF[id].short.split(' ').pop() : REF[id].short}
                            </Link>
                          </span>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
          <div className="btn-row">
            <a className="btn" href="https://github.com/OpenStrap/analytics" target="_blank" rel="noreferrer">
              Read the analytics code
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="sec sec--night" aria-labelledby="tiers-title">
        <div className="wrap">
          <Head
            id="tiers-title"
            eyebrow="Confidence"
            title={
              <>
                Every number says <span>how sure it is.</span>
              </>
            }
            sub="Four levels, set by how well the method holds up on a wrist sensor."
          />
          <ol className="tiers">
            {TIERS.map((t, i) => (
              <Reveal key={t.name} as="li" className="tier" delay={i * 0.08}>
                <span className="tier__meter" aria-hidden="true">
                  {[0, 1, 2, 3].map((n) => (
                    <i key={n} className={n < 4 - i ? 'is-on' : ''} />
                  ))}
                </span>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="gaps-title">
        <div className="wrap gaps">
          <Reveal className="gaps__text">
            <p className="head__eyebrow">Missing data</p>
            <h2 id="gaps-title" className="head__title">
              No data, <span>no number.</span>
            </h2>
            <p className="gaps__body">
              A missing input shows as a dash, never a plausible-looking guess. Recovery waits for 14 nights of your own
              data and tells you how many it still needs.
            </p>
            <p className="gaps__body">
              These numbers are OpenStrap’s own, so they won’t match another app’s scores.
            </p>
            <p className="gaps__body">
              Sleep stages are the weakest number. Tested against lab sleep studies on 49 people, agreement was low
              (kappa 0.13, where 0 is chance and 1 is perfect). Read them as a rough guide.
            </p>
          </Reveal>
          <Reveal className="gaps__demo" delay={0.1}>
            <div className="demo-card">
              <p className="demo-card__label">Recovery</p>
              <p className="demo-card__value">—</p>
              <p className="demo-card__note">Need 6 more nights</p>
              <div className="demo-card__bar" aria-hidden="true">
                <motion.span
                  initial={{ width: '0%' }}
                  whileInView={{ width: '57%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
                />
              </div>
              <p className="demo-card__foot">8 of 14 nights</p>
            </div>
            <p className="gaps__small">How the app shows it. Example layout; the numbers are illustrative.</p>
          </Reveal>
        </div>
      </section>

      <section className="sec" aria-labelledby="refs-title">
        <div className="wrap">
          <Head
            id="refs-title"
            eyebrow="References"
            title={
              <>
                The papers we cite. <span>Read them yourself.</span>
              </>
            }
            sub="Each method above links here. The same references sit in the comments of the analytics code."
          />
          <ol className="refs">
            {REFS.map((r) => (
              <li key={r.id} id={`ref-${r.id}`}>
                <span className="refs__authors">{r.authors}.</span> <span className="refs__title">{r.title}</span>{' '}
                <span className="refs__source">{r.source}</span>
                {r.href && (
                  <>
                    {' '}
                    <a className="refs__link" href={r.href} target="_blank" rel="noreferrer">
                      {r.href.replace('https://', '')}
                    </a>
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
