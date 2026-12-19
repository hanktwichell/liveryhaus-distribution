# Releases and downloads

## Where builds come from

Every push to `main` in hanktwichell/liveryhaus builds, on Hank's Mac (a self-hosted Actions runner, so no paid minutes), the Windows installer, the Windows portable exe and the macOS apps (Apple silicon and Intel). Each build is published in this repo as a pre-release named `<stage>-<n>` (now `alpha-<n>`), and builds from `main` also update the `update-feed-<stage>` release that the in-app updater reads.

The store page's Download buttons should point at the newest build for each platform. Until there is a stable release, link to the releases page: `https://github.com/hanktwichell/liveryhaus-distribution/releases`.

## Before the first public download

These come from the legal thread and have to be done before the download link goes on a public page:

1. Build with `LMU_NO_PRIVATE_ASSETS=1` so no game car models, stock liveries or game textures are inside, and check the packaged resources.
2. Delete the old public releases that carried the car models, and clean them out of the repo history (or publish from a fresh repo).
3. Decide whether the download comes from GitHub releases or from Polar (a File Downloads benefit can attach the installer to the free tier and the Pro product, but then every download needs a checkout).

## Unsigned builds

The macOS build isn't code signed (no Apple Developer account yet), so macOS says the app "cannot be opened" the first time. The store page tells people to right-click the app and choose **Open**. Windows SmartScreen may show "Windows protected your PC"; the page tells people to choose **More info > Run anyway**. A paid launch should budget for signing on both.

## Turning the paywall on (when Hank says so)

1. Live store values are in `src/shared/license.ts` (see STORE-CONFIG.md).
2. Set `STORE.paywallEnabled = true` in a PR, build, and test a free key on Windows and macOS.
3. Give current alpha and beta users a free key first (Part 2 of the setup checklist), so nobody loses features.
