import Meta from '../Meta'
import PageHead from '../PageHead'
import headDevices from '../assets/header-devices.webp'
import Devices from '../Devices'
import '../pages/Pages.css'

export default function DevicesPage() {
  return (
    <>
      <Meta title="Devices" description="Fitness bands, chest straps and scales that work with OpenStrap today, what is in development, and what to know before you pair." />
      <PageHead
        photo={headDevices}
        label="Devices"
        title="Works with what you already wear."
        intro="OpenStrap connects to each device directly over Bluetooth. No maker’s app in between."
      />
      <Devices variant="full" />
    </>
  )
}
