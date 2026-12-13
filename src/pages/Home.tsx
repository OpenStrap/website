import Meta from '../Meta'
import Hero from '../Hero'
import Proof from '../sections/Proof'
import AppShowcase from '../sections/AppShowcase'
import Tracks from '../sections/Tracks'
import NoSignup from '../sections/NoSignup'
import HowItWorks from '../HowItWorks'
import Devices from '../Devices'
import Methods from '../sections/Methods'
import OpenSource from '../sections/OpenSource'
import Download from '../sections/Download'
import '../sections/sections.css'

/*
 * Order follows what the audience asks, in turn (research, Nov 2026):
 * is it legit and does it work with mine, what does it show, what does it cost me,
 * can the maker switch it off, which devices exactly, are the numbers sound, who builds it.
 * Night and paper sections alternate.
 */
export default function Home() {
  return (
    <>
      <Meta description="A free, open-source health app for the wearables you already own. No subscription, no account, computed on your phone." />
      <Hero />
      <Proof />
      <AppShowcase />
      <Tracks />
      <NoSignup />
      <HowItWorks />
      <Devices variant="teaser" />
      <Methods />
      <OpenSource />
      <Download />
    </>
  )
}
