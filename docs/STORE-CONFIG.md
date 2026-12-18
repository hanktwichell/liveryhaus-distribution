# Store settings (public values only)

These values are public: Polar puts the organization ID in every checkout, and the checkout link is meant to be shared. They are what the app and the store page need.

**Never put a Polar access token here** (`polar_oat_...` or `polar_pat_...`), or anywhere in the app or a repo. The app checks keys through Polar's public customer-portal endpoints, which don't use one.

| Setting | Sandbox (test) | Live | Where to find it | Where it goes |
| --- | --- | --- | --- | --- |
| Organization ID | `9290114a-798a-4bde-8690-b0e924874cf7` | `bf3cd253-cc8b-42fd-9e06-6d41b4fe11fc` | Polar: Settings > General | liveryhaus `src/shared/license.ts`, `STORE.organizationId` |
| License benefit ID | `e126032a-ab9b-4140-941b-e05eff53e01f` | `ac4a8841-016d-40a8-93dc-604069bd2aa5` | Catalog > Benefits > the license benefit | `STORE.benefitId` |
| Checkout link | `https://sandbox-api.polar.sh/v1/checkout-links/polar_cl_I3oGK1VSXyEmzgGkzRF0FX1OAbqsIyM8w4MlQ0AJ0hr/redirect` | `https://buy.polar.sh/polar_cl_Wwh79KtEMfNaoyn1YjVEVHhhgBFm7woq5pyu30UxRqO` | Catalog > Checkout Links | `STORE.checkoutUrl`, and the Buy button on `site/index.html` |
| Store page | | _not set_ | Settings > Storefront (`https://polar.sh/<slug>`) | `STORE.storeUrl` |
| Customer portal | | _not set_ | `https://polar.sh/<slug>/portal` | `STORE.myOrdersUrl` ("Find My Key") |
| License API | `https://sandbox-api.polar.sh/v1/customer-portal/license-keys` | `https://api.polar.sh/v1/customer-portal/license-keys` | fixed | `STORE.licenseApi` |
| Buy Me a Coffee | | _not set_ | your page | `STORE.buyMeACoffeeUrl`, store page footer |
| Price | | $9.99 (proposed) | Catalog > Products | store page |

## Product settings to match the app

- License Keys benefit: **Limit Activations = 2**, no expiry, no usage limit, prefix `LIVERYHAUS`.
- The app asks Polar to check a key at most every 14 days when online, and keeps Pro working offline for 180 days after the last successful check.
- The paywall switch is `STORE.paywallEnabled` in the app. It stays `false` until Hank says to turn it on.

## Testing without Polar

The liveryhaus repo has a stand-in license server, `tools/license-mock/server.mjs`, that answers like Polar. See "Testing the license" in that repo's PR.
