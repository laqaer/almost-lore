# Almost Lore

Original longform on public-record historical near-misses and weird history. Published by Laqaer.

`/llms.txt` lists each essay whose source book or further reading carries the `laqaer-20` tag.

Published at `almostlore.com`. Set `NEXT_PUBLIC_SITE_URL` if the deploy URL should differ.

## Stories

| Route | Subject |
| --- | --- |
| `/` | Hub: what this is, the story index, and how to reach us |
| `/stories/poyais-invented-country` | Gregor MacGregor / Poyais |
| `/stories/aqua-tofana-myth-vs-record` | Aqua Tofana, myth vs archive |
| `/stories/balloon-almost-atlantic` | Zanussi, July 1978 |
| `/stories/forgotten-scheme` | Beach pneumatic subway, 1870 |
| `/stories/fashoda-incident-1898` | Fashoda Incident, 1898 |
| `/stories/pig-war-san-juan` | Pig War, San Juan Island, 1859–1872 |
| `/stories/caroline-affair` | Caroline Affair and the McLeod case, 1837–1842 |
| `/stories/dogger-bank-1904` | Dogger Bank Incident, 1904 |
| `/stories/trent-affair` | Trent Affair, 1861–1862 |
| `/stories/venezuelan-crisis-1895` | Venezuelan Crisis, 1895–1899 |
| `/stories/san-francisco-fog-1950` | San Francisco bacterial spray, September 1950 |
| `/stories/bering-island-winter` | Bering’s wreck on Bering Island, 1741–1742 |
| `/stories/darien-scheme` | Company of Scotland at Darien, 1698–1700 |
| `/stories/aroostook-war` | Aroostook boundary dispute, 1838–1842 |
| `/dossier` | Paid Poyais working file. Checkout stays closed until Stripe is connected |
| `/support` | Corrections and refund notes, stored for the publisher |
| `/terms` | Price, delivery, and refund terms for the working file |
| `/about` | Laqaer disclosure and editorial standards |
| `/now` | Current editorial focus, longforms on the site, contact |
| `/friends` | Blogroll of people and their personal sites |
| `/privacy` | Privacy page, naming any ads, affiliate links, or analytics if added |

The archive supports local search and topic filters. Essays remain typed content. Article JSON-LD is used only on story pages. Contact uses ContactPage JSON-LD. Friends and support use WebPage JSON-LD. Eight essays show a Questions block, and those pages emit FAQPage JSON-LD from the same questions and answers: Poyais, Darien, Fashoda, the Trent Affair, the Pig War, the Venezuela crisis, Aqua Tofana, and the Bering Island winter. The Venezuela crisis, Aqua Tofana, and the Bering Island winter also open with a short summary taken from that essay.

Card checkout and the support queue live on the Cloudflare Worker `almost-lore-ops`, not in this static export. The paid file body is not in this public repository. Operating notes are in `ops/`.

## Local

```bash
npm install
npm run dev
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

The browser suite drives the built site in desktop and mobile Chromium:

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

The suite checks archive filters, story navigation, link sharing, image delivery, and narrow layouts.
It serves `out/` on `http://127.0.0.1:4322` and stops that server after the run.
Browser failures retain traces and screenshots in `test-results/`. Open the report with `npx playwright show-report`.
To inspect the same static export manually, run `npm run serve:export`.

The separate `npm run test:e2e:ops` command checks the live scheduled reconciliation.
It does not verify checkout or download completion.

## Deployment

Production uses Vercel's Git integration for `laqaer/almost-lore`, branch `main`.
The project is `almost-lore` in `laqaers-projects`. Its production domain is `almostlore.com`. `vercel.json` permanently redirects every `www.almostlore.com` path to the same path on `almostlore.com`, with an explicit `/` rule before `/:path*`.
The [editorial release record](docs/editorial-overhaul.md) contains the deployed revision and production acceptance evidence. The [SEO metadata note](docs/editorial-overhaul.md#seo-metadata-2026-11-26) records this redirect as implemented in source. The hosted redirect check is still outstanding.

1. Push or merge the verified change to `main`.
2. Confirm that the new Vercel deployment uses the expected commit and reaches `READY`.
3. Verify the changed pages on `https://almostlore.com`.
4. After the IndexNow key file is live, run `npm run indexnow`.

The root Wrangler configuration supports static export compatibility only. Never use it to deploy the ops Worker.
The website and `almost-lore-ops` deploy separately. Read [ops/STATE.md](ops/STATE.md) before changing production operations.

## AdSense

**December 13, 2026 — verification only.** The [publisher account](https://github.com/laqaer/almost-lore/issues/52) lists `almostlore.com`. Vercel production now has `NEXT_PUBLIC_ADS_PUBLISHER_ID=ca-pub-4699884202628254`. The responsive display unit is configured as `NEXT_PUBLIC_ADS_SLOT=4288348224`. On [2a6331e](https://github.com/laqaer/almost-lore/commit/2a6331e56a23369824fe5e3a9f26394a27b074b7), the local build emitted matching tags on all 27 HTML files with no loader. All 17 unit tests and both [browser checks](https://github.com/laqaer/almost-lore/blob/2a6331e56a23369824fe5e3a9f26394a27b074b7/e2e/browser/ads.spec.ts) passed with those values. [CI](https://github.com/laqaer/almost-lore/actions/runs/49177118354/job/151281089441) checks the default export; see [PR #57](https://github.com/laqaer/almost-lore/pull/57) for production verification after merge. This does not establish Google approval or ad delivery.

1. After a production build, check that the homepage’s `google-adsense-account` tag contains the client ID above and [/ads.txt](https://almostlore.com/ads.txt) lists `google.com, pub-4699884202628254, DIRECT, f08c47fec0942fa0`. Verify ownership in AdSense and [request review](https://support.google.com/adsense/answer/7584263). Leave the legacy `NEXT_PUBLIC_ADSENSE_PUB_ID` unset; conflicting values suppress both records.
2. After Google marks the site Ready, confirm the existing responsive unit. Leave Auto ads off. Publish the applicable European and US state messages in AdSense Privacy & messaging with withdrawal controls. The [AdSense tag loads Google's messages](https://developers.google.com/funding-choices/fc-api-docs); the manual units wait for consent data, not a presumed grant. Confirm the published configuration before changing the source gate in `lib/ads.ts`.
3. Set `NEXT_PUBLIC_ADS_ENABLED=true` for production. Rebuild and check consent, refusal, withdrawal, navigation and real delivery without clicking ads. Only the homepage and essays should have units. To stop serving, unset the enable flag and rebuild. Review, ad impressions and earnings are separate outcomes.

## IndexNow

Run `npm run indexnow` after a production deploy. The key file must already be live at `https://almostlore.com/7843aae65a441c1d1eea85e21facde25.txt` (body is the key). `npm run build` does not submit. `npm run indexnow -- --dry-run` prints the payload and does not send it.
