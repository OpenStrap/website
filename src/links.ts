// External links used across the site. TestFlight is the public Community group; re-check before launch.
// TARGETS are the real URLs. The site links to /go/<name> instead (see LINKS), and the Worker counts the click
// and redirects, so every outbound click is measured. The Worker imports TARGETS from here.
export const TARGETS = {
  testflight: 'https://testflight.apple.com/join/2BVSwq65',
  apk: 'https://github.com/OpenStrap/edge/releases/latest',
  github: 'https://github.com/OpenStrap',
  edge: 'https://github.com/OpenStrap/edge',
  contributing: 'https://github.com/OpenStrap/edge/blob/main/CONTRIBUTING.md',
  issues: 'https://github.com/OpenStrap/edge/issues',
  discord: 'https://discord.gg/dUXds5MWkd',
  reddit: 'https://www.reddit.com/r/OpenStrap/',
  x: 'https://x.com/openstrap',
  linkedin: 'https://www.linkedin.com/company/openstrap/',
  instagram: 'https://www.instagram.com/openstrap.edge/',
  sponsors: 'https://github.com/sponsors/abdulsaheel',
  hackaday: 'https://hackaday.com/2026/07/15/making-a-locked-down-wearable-work-without-a-subscription/',
  adafruit: 'https://blog.adafruit.com/2026/07/15/openstrap-edge-makes-a-whoop-4-0-band-useful-without-a-subscription/',
}

export const LINKS = Object.fromEntries(Object.keys(TARGETS).map((k) => [k, `/go/${k}`])) as Record<keyof typeof TARGETS, string>

export const EASE = [0.22, 1, 0.36, 1] as const
