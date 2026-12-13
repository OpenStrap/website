import { useState } from 'react'
import { Head, Reveal } from './ui'
import Arrow from './Arrow'
import { LINKS } from './links'

// Addresses copied from OpenStrap/edge DONATE.md (Nov 2026). Check against that file before changing.
const WALLETS = [
  { name: 'Bitcoin', address: 'bc1qvtcch38dcwp967ar764uu6eetw7tf907844wfq' },
  { name: 'Ethereum, Base, Arbitrum, Optimism, Polygon', address: '0x8310C89393366b7eBCD47ABa82e1dfB5ECeFFbD9' },
]

/** Donation options: a link to GitHub Sponsors and the crypto addresses. */
export default function Support() {
  return (
    <section id="support" className="sec sec--night support" aria-labelledby="support-title">
      <div className="wrap">
        <Head
          id="support-title"
          eyebrow="Support the project"
          title={
            <>
              Help keep it free. <span>For everyone.</span>
            </>
          }
          sub="Donations pay for the Apple Developer membership behind TestFlight, real hardware to test new devices, and coffee. They don’t buy priority or features."
        />
        <Reveal className="support__grid">
          <div className="support__sponsor-card">
            <h3>GitHub Sponsors</h3>
            <p>Monthly or one-off, through GitHub.</p>
            <a className="btn" href={LINKS.sponsors} target="_blank" rel="noreferrer">
              Sponsor on GitHub
              <Arrow />
            </a>
          </div>
          <div className="support__crypto">
            <h3>Or send crypto</h3>
            <ul className="wallets">
              {WALLETS.map((w) => (
                <Wallet key={w.address} {...w} />
              ))}
            </ul>
            <p className="support__note">These are the only addresses. There is no token and nothing for sale.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Wallet({ name, address }: { name: string; address: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked: the address stays selectable as text.
    }
  }
  return (
    <li className="wallet">
      <span className="wallet__name">{name}</span>
      <code className="wallet__addr">{address}</code>
      <button type="button" className="wallet__copy" onClick={copy} aria-label={`Copy ${name} address`}>
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </li>
  )
}
