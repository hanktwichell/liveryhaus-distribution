// Writes site/latest.json: the newest app build from main for the stage on sale, so the store page
// needs no GitHub API calls from visitors. Run by .github/workflows/pages.yml with GITHUB_TOKEN.
// Usage: node tools/latest-release.mjs <stage> <out.json>
import { existsSync, writeFileSync } from 'node:fs'

const [stage = 'alpha', out = 'site/latest.json'] = process.argv.slice(2)
// A downloads-paused file at the repo root turns the download buttons off until it is removed.
if (existsSync('downloads-paused')) {
  writeFileSync(out, JSON.stringify({ stage, paused: true }, null, 2) + '\n')
  console.log(`downloads paused -> ${out}`)
  process.exit(0)
}
// Builds are published to this repo. Older ones are in the app's repo, which may be private (then
// it answers 404 and is skipped).
const repos = ['hanktwichell/liveryhaus-distribution', 'hanktwichell/liveryhaus']
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'liveryhaus-store-page' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const all = []
for (const repo of repos) {
  for (let page = 1; page <= 10; page++) {
    const r = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100&page=${page}`, { headers })
    if (r.status === 404 && repo !== repos[0]) break
    if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${repo} page ${page}`)
    const list = await r.json()
    all.push(...list)
    if (list.length < 100) break
  }
}
// The app's Build workflow publishes "<stage>-<n>" for main and for work branches; only main's go on the page.
const newest = all
  .filter((r) => r.tag_name.startsWith(stage + '-') && /build from main /.test(r.body || '') && r.assets.length)
  .sort((a, b) => Number(b.tag_name.split('-')[1]) - Number(a.tag_name.split('-')[1]))[0]
if (!newest) throw new Error(`No ${stage} build from main found`)
const file = (end) => {
  const f = newest.assets.find((a) => a.name.endsWith(end))
  return f ? { url: f.browser_download_url, bytes: f.size } : null
}
const version = (newest.assets[0].name.match(/-(\d+\.\d+\.\d+)-/) || [])[1] || ''
const latest = {
  stage,
  tag: newest.tag_name,
  version,
  page: newest.html_url,
  published: newest.published_at,
  windows: file('-win-x64.exe'),
  portable: file('-portable.exe'),
  mac: file('-mac-arm64.dmg'),
  macIntel: file('-mac-x64.dmg')
}
writeFileSync(out, JSON.stringify(latest, null, 2) + '\n')
console.log(`${newest.tag_name} ${version} -> ${out}`)
