import type { ReactNode } from 'react'
import community from './community.json'
import Arrow from './Arrow'
import { LINKS } from './links'
import { Head, Reveal } from './ui'
import './Community.css'

// Numbers come from src/community.json, a snapshot taken by `npm run community` (no live calls to GitHub).

// What each repository does, in the site's own words.
const REPO_ROLE: Record<string, string> = {
  edge: 'The app itself: Bluetooth, storage, the daily calculations and everything you see.',
  protocol: 'Turns the bytes a device sends over Bluetooth into named records. No dependencies.',
  analytics: 'The maths behind every metric, with the published method cited in the code.',
}

const day = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))

export default function Community() {
  const { stars, contributors, release, fetchedAt } = community
  const stats = [
    { value: stars.toLocaleString('en-US'), label: 'Stars on GitHub' },
    { value: String(contributors.length), label: 'Contributors' },
    { value: release.tag, label: `Latest release, ${day(release.date)}` },
  ]

  return (
    <>
      <section className="sec" aria-labelledby="people-title">
        <div className="wrap">
          <Head
            id="people-title"
            eyebrow="People"
            title={
              <>
                Everyone who has <span>contributed.</span>
              </>
            }
          />
          <dl className="stats">
            {stats.map((s, i) => (
              <Reveal key={s.label} className="stats__item" delay={i * 0.08}>
                <dd>{s.value}</dd>
                <dt>{s.label}</dt>
              </Reveal>
            ))}
          </dl>
          <Reveal className="crowd" delay={0.1}>
            <ul aria-label="Contributors">
              {contributors.map((c) => (
                <li key={c.login}>
                  <a href={`https://github.com/${c.login}`} target="_blank" rel="noreferrer" className="crowd__face">
                    <img src={c.file} alt="" width="72" height="72" loading="lazy" />
                    <span className="crowd__name">{c.login}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="crowd__note">GitHub numbers as of {day(fetchedAt)}.</p>
          </Reveal>
        </div>
      </section>

      <section className="sec sec--night" aria-labelledby="repos-title">
        <div className="wrap">
          <Head
            id="repos-title"
            eyebrow="The code"
            title={
              <>
                Three repositories. <span>All public.</span>
              </>
            }
            sub="Licensed AGPL-3.0."
          />
          <ul className="repos">
            {community.repos.map((r, i) => (
              <Reveal key={r.name} as="li" delay={i * 0.08}>
                <a className="repo" href={r.url} target="_blank" rel="noreferrer">
                  <span className="repo__name">
                    {r.name}
                    <Arrow size={18} />
                  </span>
                  <p className="repo__desc">{REPO_ROLE[r.name] ?? r.description}</p>
                  <p className="repo__meta">
                    <span>{r.stars.toLocaleString('en-US')} stars</span>
                    <span>{r.forks} forks</span>
                    <span>{r.language}</span>
                  </p>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="ways-title">
        <div className="wrap">
          <Head
            id="ways-title"
            eyebrow="Get involved"
            title={
              <>
                Three ways in. <span>Pick one.</span>
              </>
            }
          />
          <ul className="ways">
            <Way
              title="Try the beta"
              body="On iPhone through TestFlight. On Android, the APK from the latest GitHub release."
              links={[
                ['TestFlight', LINKS.testflight],
                ['Android APK', LINKS.apk],
              ]}
              icon={<path d="M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM12 8v6m-3-3 3 3 3-3" />}
            />
            <Way
              title="Talk to us"
              body="Ask questions, share feedback and follow development."
              links={[
                ['Discord', LINKS.discord],
                ['r/OpenStrap', LINKS.reddit],
                ['X', LINKS.x],
                ['Instagram', LINKS.instagram],
                ['LinkedIn', LINKS.linkedin],
              ]}
              icon={<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-4 3v-3H6a2 2 0 0 1-2-2Zm4 4h8M8 13h5" />}
            />
            <Way
              title="Contribute"
              body="Pick an open issue, test a device you own, or help add a new one."
              links={[
                ['Contributing guide', LINKS.contributing],
                ['Open issues', LINKS.issues],
              ]}
              icon={<path d="m9 8-4 4 4 4m6-8 4 4-4 4m-2-10-2 12" />}
            />
          </ul>
        </div>
      </section>
    </>
  )
}

function Way({ title, body, links, icon }: { title: string; body: string; links: [string, string][]; icon: ReactNode }) {
  return (
    <Reveal as="li" className="way">
      <svg
        className="way__icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {icon}
      </svg>
      <h3 className="way__title">{title}</h3>
      <p className="way__body">{body}</p>
      <p className="way__links">
        {links.map(([label, href]) => (
          <a key={href} href={href} target="_blank" rel="noreferrer">
            {label}
            <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
              <path
                d="M3 11 11 3M5 3h6v6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ))}
      </p>
    </Reveal>
  )
}

