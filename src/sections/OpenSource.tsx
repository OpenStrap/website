import Arrow from '../Arrow'
import { LINKS } from '../links'
import { Head, Reveal } from '../ui'
import community from '../community.json'

// From the `npm run community` snapshot (no live calls to GitHub).
const asOf = new Date(community.fetchedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
const NUMBERS = [
  { value: community.stars, label: 'Stars on GitHub' },
  { value: community.forks, label: 'Forks' },
  { value: community.contributors.length, label: 'Contributors' },
]

export default function OpenSource() {
  return (
    <section className="sec open" aria-labelledby="open-title">
      <div className="wrap">
        <Head
          id="open-title"
          eyebrow="Open source"
          title={
            <>
              Built in the open. <span>Read every line.</span>
            </>
          }
          sub="Licensed AGPL-3.0. Anyone can read how your data is handled, report a problem, or help add a device."
        />

        <ul className="open__nums">
          {NUMBERS.map((n, i) => (
            <Reveal key={n.label} as="li" delay={i * 0.08}>
              <span className="open__value">{n.value.toLocaleString('en-US')}</span>
              <span className="open__label">{n.label}</span>
            </Reveal>
          ))}
        </ul>

        <Reveal className="faces" delay={0.1}>
          <ul aria-label="Contributors">
            {community.contributors.map((c) => (
              <li key={c.login}>
                <a href={`https://github.com/${c.login}`} target="_blank" rel="noreferrer" title={c.login}>
                  <img src={c.file} alt={c.login} width="64" height="64" loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
          <p className="faces__note">GitHub numbers as of {asOf}.</p>
        </Reveal>

        <div className="btn-row">
          <a className="btn" href={LINKS.edge} target="_blank" rel="noreferrer">
            View the code
            <Arrow />
          </a>
          <a className="btn btn--ghost" href={LINKS.contributing} target="_blank" rel="noreferrer">
            Contribute
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
