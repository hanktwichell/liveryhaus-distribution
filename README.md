# Liveryhaus distribution

The store and download side of [Liveryhaus](https://github.com/hanktwichell/liveryhaus). The app's License screen and Pro checks live in the liveryhaus repo; this repo holds what sits around them.

| Path | What it is |
| --- | --- |
| [docs/SETUP-CHECKLIST.md](docs/SETUP-CHECKLIST.md) | Step-by-step Polar store setup: sandbox, the Pro product with license keys (2 computers), free beta keys, going live, payouts and tax. Marks which steps Hank does himself. |
| [docs/STORE-CONFIG.md](docs/STORE-CONFIG.md) | The public store values (organization ID, benefit ID, checkout link) and where each goes. |
| [docs/RELEASES.md](docs/RELEASES.md) | Where downloads come from, what must happen before a public download, and how to turn the paywall on. |
| [site/](site/) | The store and download page (one static HTML file). Published by `.github/workflows/pages.yml`. |

## Rules

- No secrets in this repo, ever. The app and the page only use public values. A Polar access token (`polar_oat_...`, `polar_pat_...`) never goes in a file, a commit or a chat.
- Exporting liveries is never locked. Buy Me a Coffee is an optional tip and never unlocks anything.
- The paywall stays off in released builds until Hank says to turn it on.
- American English, plain wording, no em dashes.
