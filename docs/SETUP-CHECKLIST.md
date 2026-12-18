# Store setup checklist (Polar)

Liveryhaus Pro is sold through [Polar](https://polar.sh), which is the merchant of record: it is the legal seller, charges the buyer, and files sales tax and VAT for you. Polar also makes the license keys and checks them, so there is no server to run.

Lemon Squeezy was the first plan, but it closed to new stores on November 16, 2026 and stops taking payments on March 31, 2027 ([announcement](https://www.lemonsqueezy.com/blog/saying-goodbye-to-lemon-squeezy)). Its replacement, Stripe Managed Payments, has no license keys.

**Who does what.** Steps marked **YOU** need you in person: they ask for your identity, your bank, or a choice only you can make. Steps marked **CLAUDE** can be done for you once the earlier steps are finished; tell Claude the values from [STORE-CONFIG.md](STORE-CONFIG.md).

**Never** paste a Polar access token (they start with `polar_oat_` or `polar_pat_`) into the app, this repo, the liveryhaus repo, or a chat. The app doesn't need one. Nothing in this checklist asks you to make one.

---

## Part 1. Test store (sandbox)

Polar's sandbox is a separate copy of Polar with fake money. Build and test everything here first.

- [ ] **YOU** Open [sandbox.polar.sh/start](https://sandbox.polar.sh/start) and make an account. Use the email you want buyers to see for support.
- [ ] **YOU** Create an organization named **Liveryhaus**. Its slug (for example `liveryhaus`) becomes the store address.
- [ ] **YOU** Create the license benefit: **Catalog > Benefits > Create Benefit**
  - Type: **License Keys**
  - Description: `Liveryhaus Pro license key`
  - Key prefix: `LIVERYHAUS`
  - Expires: **off** (lifetime)
  - Limit Activations: **on**, limit **2**
  - Enable user to deactivate instances via Polar: **on** (buyers can free a computer from the customer portal if the old one died)
  - Limit Usage: **off**
- [ ] **YOU** Create the product: **Catalog > Products > New Product**
  - Name: `Liveryhaus Pro`
  - Billing: **One-time purchase**
  - Price: fixed, **$9.99** (or any price up to $10). A "pay what you want" price with a minimum also works if you'd like buyers to be able to add a tip.
  - Description: one or two plain sentences, for example: "Unlocks 3D painting and the pro tools in Liveryhaus on up to 2 computers. One payment, no subscription."
  - Under **Automated Benefits**, pick the `Liveryhaus Pro license key` benefit. Save.
- [ ] **YOU** Make the buy link: **Catalog > Checkout Links > +**, label `App and website`, product `Liveryhaus Pro`, **Allow discount codes** on. Copy the link (it looks like `https://sandbox-api.polar.sh/v1/checkout-links/polar_cl_.../redirect`).
- [ ] **YOU** Copy the three public values into [STORE-CONFIG.md](STORE-CONFIG.md) (Sandbox column) and send them to Claude:
  - **Organization ID**: Settings > General.
  - **Benefit ID**: Catalog > Benefits, open the license benefit, copy its ID.
  - **Checkout link** from the step above.
- [ ] **CLAUDE** Point a test build of the app at the sandbox and run the end-to-end test (buy with the test card, activate on two computers, refuse a third, sign out, disable a key).
- [ ] **YOU** Make one test purchase yourself from the checkout link with card `4242 4242 4242 4242`, any future date, any CVC. The sandbox only emails members of your organization, so use your own email. Confirm the receipt shows a key starting with `LIVERYHAUS-`.
- [ ] **YOU** In the app (test build from Claude): **Help > License...**, paste the key, **Activate**. Then try a Pro tool such as Photo Mode.

## Part 2. Free keys for beta testers and friends

Every free key is a normal Polar key, so it shows in **Catalog > Benefits > (license benefit) > License Keys**, and you can turn any of them off there (status **Disabled**).

Pick one way (or both):

- [ ] **YOU** Discount code (good for a group). **Catalog > Discounts > New Discount**
  - Name: `Beta tester thank-you`
  - Code: something hard to guess, for example `PITLANE-7Q4K`
  - **Percentage discount**, **100**
  - Products: **Liveryhaus Pro** only
  - **Maximum number of redemptions**: the number of free keys you want to give (for example 20). Once that many are used, the code stops working.
  - **Maximum redemptions per customer**: 1
  - **Ends at**: a date, for example 30 days out
  - Share the code privately (DM, not a public post). If it leaks, delete the discount; keys already made keep working unless you disable them.
- [ ] **YOU** One person at a time. **Customers > (add the person by email) > Benefit Grants > Grant benefit**, pick the license benefit. Polar emails them a key. Use this for single friends; no code to leak.

## Part 3. Go live

- [ ] **YOU** Switch to the live dashboard at [polar.sh](https://polar.sh) and create the same organization there (sandbox data doesn't carry over). Repeat the benefit, product, checkout link and discount steps from Parts 1 and 2.
- [ ] **YOU** **Finance > Account**: work through every item on the checklist there. Polar needs:
  - your identity (photo ID, through Stripe)
  - a payout account: **Create payout account**, your country of residence, then Stripe asks for your bank. The bank must be in your country, in its currency.
  - a product with a description (done above)
  - a checkout setup (the checkout link)
  - a website that loads (the store page in this repo, once published; see Part 4)
  - a verified support email
- [ ] **YOU** Click **Submit for review**. The first check is automatic and usually takes a couple of minutes. If it says "Additional review required", use **Submit an appeal** and explain: a one-time desktop app license for a livery editor for sim racing games, sold with license keys.
- [ ] **YOU** Tax details: none to file for sales; Polar collects and pays sales tax and VAT as the seller. Your payouts are your income. Stripe will ask for your tax ID (SSN or EIN in the US) during payout onboarding, and you'll get the year's tax form from the payout account (Stripe Express). Ask your accountant how to report it; forming the LLC first (see the legal thread) changes whose name goes here.
- [ ] **YOU** Copy the live Organization ID, Benefit ID and checkout link into [STORE-CONFIG.md](STORE-CONFIG.md) (Live column) and tell Claude.
- [ ] **CLAUDE** Put the live values into `src/shared/license.ts` in the liveryhaus repo (still with the paywall off), and check activation against the live store with one of your free keys.
- [ ] **YOU** Tell Claude when to turn the paywall on. Until then every build keeps all features unlocked for everyone, so alpha and beta users lose nothing.

## Part 4. Store page and Buy Me a Coffee

- [ ] **YOU** Make your Buy Me a Coffee page (optional) and send Claude the link. It shows in the app under **Help** and in **About**, and on the store page. It never unlocks anything.
- [ ] **YOU** Decide where the store page lives. This repo is private, and GitHub Pages needs a public repo on a free account. Options:
  1. Make this repo public (it holds no secrets by design), then **Settings > Pages > Source: GitHub Actions**. The workflow in `.github/workflows/pages.yml` publishes `site/`.
  2. Keep it private and host `site/` on Cloudflare Pages or Netlify (free), pointed at this repo.
  3. Skip it for now and use Polar's own storefront (`https://polar.sh/<your-slug>`), which is enabled under Settings > Storefront.
- [ ] **CLAUDE** Fill the store page's buy link, price, download links and Buy Me a Coffee link from STORE-CONFIG.md.

## Fees (checked December 18, 2026)

New Polar organizations start on the free **Starter** plan: **5% + 50¢** per sale, plus **1.5%** on cards issued outside the US ([Polar fees](https://polar.sh/docs/merchant-of-record/fees)). On a $9.99 sale that is about $1.00, so you keep about $9.00. Payouts are manual (**Finance > Payouts > Withdraw**, minimum $10), each carries Stripe's payout fee, and new sales wait 7 days before they can be withdrawn.

## If something goes wrong

- **A buyer's key says "already signed in on 2 computers"**: they can sign out in the app on the old computer, or remove the old computer in Polar's customer portal. You can also remove an activation from the key's page in the dashboard.
- **A key was shared publicly**: open it under the license benefit and set it to **Disabled**, or **Rotate** it (the buyer gets a new key string; the old one stops working). Apps using it lose Pro at their next check (within 14 days when online).
- **Refund**: refund the order in Polar; then disable the key if it wasn't revoked automatically.
