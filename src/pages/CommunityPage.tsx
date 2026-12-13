import Meta from '../Meta'
import PageHead from '../PageHead'
import headCommunity from '../assets/header-community.webp'
import Community from '../Community'
import Support from '../Support'

export default function CommunityPage() {
  return (
    <>
      <Meta title="Community" description="OpenStrap is built in public on GitHub. See the contributors, the code, and how to get involved." />
      <PageHead
        photo={headCommunity}
        label="Community"
        title="Built in public, on GitHub."
        intro="Anyone can read the code, report a problem, or help bring a new device to the app."
      />
      <Community />
      <Support />
    </>
  )
}
