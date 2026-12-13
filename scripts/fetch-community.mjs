// Snapshot of public GitHub numbers and contributor avatars for the Community section.
//
// Run: npm run community
// Writes src/community.json and saves avatars to public/community/, so visitors' browsers
// never contact GitHub just to render the page.
//
// Uses unauthenticated GitHub API calls (60/hour). Set GITHUB_TOKEN to raise the limit.

import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const ORG = 'OpenStrap'
const REPOS = ['edge', 'protocol', 'analytics']
const AVATAR_DIR = 'public/community'
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'openstrap-website-build',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
}

async function gh(path) {
  const res = await fetch(`https://api.github.com/${path}`, { headers })
  if (!res.ok) throw new Error(`GitHub ${path}: ${res.status} ${res.statusText}`)
  return res.json()
}

const repos = await Promise.all(REPOS.map((r) => gh(`repos/${ORG}/${r}`)))
const release = await gh(`repos/${ORG}/edge/releases/latest`)

// Every human who contributed to any of the three repos, ranked by total contributions.
const people = new Map()
for (const r of REPOS) {
  const list = await gh(`repos/${ORG}/${r}/contributors?per_page=100`)
  for (const c of list) {
    if (c.type !== 'User') continue
    const p = people.get(c.login) ?? { login: c.login, avatar: c.avatar_url, contributions: 0 }
    p.contributions += c.contributions
    people.set(c.login, p)
  }
}
const contributors = [...people.values()].sort((a, b) => b.contributions - a.contributions)

await mkdir(AVATAR_DIR, { recursive: true })
for (const p of contributors) {
  const res = await fetch(`${p.avatar}&s=96`, { headers: { 'User-Agent': headers['User-Agent'] } })
  if (!res.ok) throw new Error(`avatar ${p.login}: ${res.status}`)
  const file = `${p.login}.png`
  await writeFile(join(AVATAR_DIR, file), Buffer.from(await res.arrayBuffer()))
  p.file = `/community/${file}`
  delete p.avatar
}

const snapshot = {
  fetchedAt: new Date().toISOString(),
  repos: repos.map((r) => ({
    name: r.name,
    description: r.description,
    url: r.html_url,
    stars: r.stargazers_count,
    forks: r.forks_count,
    language: r.language,
  })),
  stars: repos.reduce((n, r) => n + r.stargazers_count, 0),
  forks: repos.reduce((n, r) => n + r.forks_count, 0),
  release: { tag: release.tag_name, date: release.published_at, url: release.html_url },
  contributors,
}
await writeFile('src/community.json', JSON.stringify(snapshot, null, 2) + '\n')
console.log(
  `community: ${snapshot.stars} stars, ${snapshot.forks} forks, ${contributors.length} contributors, ${release.tag_name}`,
)
