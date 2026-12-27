# Experiments

Rules below were written before the pages were public. Do not move the metric after the window starts.

## E1 — Pig War essay, organic search

- Hypothesis: A sourced essay on the San Juan Island Pig War is indexed from almostlore.com and is a page someone can land on for that incident.
- Audience: Readers searching for the Pig War, the San Juan boundary dispute, or the “only casualty was a pig” line.
- Offer: The free essay. No paywall.
- Channel: Organic search. The page is added to the existing sitemap. No paid promotion. No posts from a personal account.
- Cost ceiling: $0 new spend.
- Success metric: `https://almostlore.com/stories/pig-war-san-juan` returns HTTP 200 on production, and within 21 days of that deploy the URL is indexed or appears in a Google result. Indexing we cannot see is not success.
- Evaluation window: 21 days from the production deploy that contains the essay.
- Stop / pivot: If the URL is not indexed at day 21, do not write a second essay in the same pattern until the first can be measured. Fix titles, internal links, or Search Console access before adding volume.
- Launch status (historical): window open, indexing not observed. Production first returned HTTP 200 for `https://almostlore.com/stories/pig-war-san-juan` at 2026-09-26T05:22:00Z (response `Date` header; Vercel deployment `dpl_5pc6yD7MmWHv6VqGkC4yFa3ZdHLR`, commit `d67eba1`). `www` returned the same page. The 21-day window runs through 2026-10-17. A cron probe at 05:13:45Z, before this deploy, recorded 404 and does not start the window. Search Console is not connected. A Google verification TXT already exists on the domain. OpenSEO credits are 0, so no paid index check was run.

### E1 Evaluation, 2026-10-18

Status: closed without demonstrated success. The original deadline was 2026-10-17 at 05:22 UTC. It has not moved.
This evaluation occurred after the deadline, at approximately 03:50 UTC on October 18. No verified indexing evidence was recorded within the window.

- The production URL returned HTTP 200 during this evaluation.
- A Google search for `site:almostlore.com/stories/pig-war-san-juan` displayed no matching organic result. Only a Search Console promotion appeared.
- The same Bing query displayed unrelated results. None of the displayed results established indexing of this URL.
- Web searches for the exact site path and `"almostlore.com" "Pig War"` returned no results.
- Search Console indexing evidence remains unavailable. These searches do not prove that the URL is absent from every search index.

The HTTP requirement passed. The indexing requirement was not demonstrated, so E1 does not count as a success.
Apply the original stop rule: do not add another essay in this pattern until the first can be measured.
Keep future work limited to evidenced title or internal-link repairs, or indexing measurement access. Do not extend this experiment or count submission acceptance as indexing.

### E1 Measurement Follow-up, 2026-10-29

Search Console access is now available through OpenSEO project `cd37cdd7-bd46-45a4-83fd-ad493669cd90`.
A read-only inspection returned `NEUTRAL`: "Discovered - currently not indexed" for the Pig War URL.
Google lists the sitemap and referring pages but supplies no last crawl time or canonical verdict.
This is stored index status, not a live crawl. See the [inspection receipt](../docs/evidence/2026-10-29/indexing.json).
It agrees with the [October 28 receipt](../docs/evidence/2026-10-28/search-console.json) from [PR #29](https://github.com/laqaer/almost-lore/pull/29).

This resolves the measurement-access blocker. It does not establish indexing within the original window or change the October 18 evaluation.
E1 stays closed without demonstrated success, with its original 2026-10-17 05:22 UTC deadline.
Use current measurements for the next title or internal-link repair. Do not restart the experiment or repeat account setup.
No new story was added in this follow-up.

### Pre-redesign search baseline, 2026-12-12

[Search Console](https://app.openseo.so/p/cd37cdd7-bd46-45a4-83fd-ad493669cd90/search-performance) final web data, 2026-11-12 through 2026-12-09 Pacific: 78 impressions, zero clicks. Date and page totals agree. Nine essays had impressions; Darien accounted for 40, Pig War 11 and Poyais one. These are Google web results, not site visits or sales.

Stored inspection of the homepage and all 14 essays found the homepage and 10 essays indexed with matching canonicals. Aqua Tofana and Aroostook were discovered but not indexed; Fashoda and Forgotten Scheme were unknown to Google. [Pig War](https://search.google.com/search-console/inspect?resource_id=sc-domain:almostlore.com&id=5wRZj3ClMT5xH4Oj7aJiCw) passed, last crawled November 27. Its first reported impression in the September 25–December 9 page-filtered series was November 7, not proof of its first indexing date. E1 remains closed without demonstrated success by October 17. This baseline predates [the homepage change](https://github.com/laqaer/almost-lore/pull/49).

## E2 — Poyais working file, $9 once

- Hypothesis: A reader who wants the citable loan table, not another retelling, will pay $9 once for the printable working file.
- Audience: Readers of the free Poyais essay, including writers and teachers.
- Offer: One HTML dossier, delivered after a paid Stripe Checkout session for exactly $9. The essay stays free. Refund within 14 days if the file is missing or is not the dossier described on `/dossier`.
- Channel: The link on the Poyais essay and the dossier page. No ads.
- Cost ceiling: $0 new spend. Stripe’s card fee, if a real charge happens, is a cost of that sale, not a budget to exceed in advance.
- Success metric: One live-mode paid session from a customer who is not the owner, or ten live checkout sessions started, inside the window.
- Evaluation window: 30 days from the first day `/dossier` shows the pay button because Stripe is connected.
- Stop / pivot: If the window ends with zero checkout sessions started, stop defending the $9 file. Change the artifact, the price, or the audience. Do not count days while checkout is closed.
- Status: open. By 2026-10-16 at 03:46 UTC, the rendered `/dossier` page showed "Pay $9 and continue to checkout". The status endpoint reported `stripeConfigured`, `stripeLive`, `webhookConfigured`, and `dossierStored` as true, with `paused` false.
- Start and deadline: use 2026-10-15 as the conservative start date and 2026-11-14 as the evaluation date. The exact activation time is unverified. The last closed observation was 2026-10-15 at 03:43 UTC. The first browser confirmation was 2026-10-15 in Pacific time (2026-10-16 UTC). This date choice does not extend the window for delayed verification.
- Measurement failure, verified 2026-10-17 (historical): the October 16 cron threw an exception after 50 subrequests. The latest summary then remained the October 15 cron, with source `no_stripe_key`. Current sales were unknown. The repair then awaited deployment approval in [issue #23](https://github.com/laqaer/almost-lore/issues/23). The evaluation date did not change. No checkout session or charge was created during verification.
- Measurement restored, verified 2026-10-19: the latest summary is the October 18 cron at `2026-10-18T13:00:28.914Z`, with ledger source `stripe_checkout_sessions`. The production read-only E2E check passes. [Issue #23 records successful scheduled acceptance](https://github.com/laqaer/almost-lore/issues/23#issuecomment-6250463123) and is closed. The summary reports zero paid sessions but does not report checkout starts. Its account-wide 100-session limit, incomplete fees and refunds, and lack of automatic owner exclusion still prevent full demand and profit measurement. This recovery does not establish E2 success or change its deadline.
- Owner test purchases, including live-mode purchases later refunded, verify payment plumbing only. Exclude them from customer revenue and the original demand metric. Keep the original success metric above unchanged.

### E2 Evaluation Attempt, 2026-11-14

The evaluation is inconclusive because checkout-start evidence is unavailable. This supersedes the open-status description above.
The evaluation date remains November 14. Any later reconstruction must use transactions from the original experiment window.

- At 20:22 Pacific time on November 14, `/api/status` returned the November 14 cron summary from `13:00:14.384Z`.
- That bounded summary reports zero paid sessions and zero cash. It omits checkout starts and retains provisional accounting.
- Stripe's account-list operation returned `UNAUTHORIZED` and requires reauthentication. This pass obtained no processor session export.
- The production HTTP check passes one test with no skips. It verifies summary freshness and page probes.

Neither original success branch is established by these observations. The zero-checkout-start condition for the original pivot rule also remains unverified.
Retain the original metric and window when recovering the missing counts. Exclude owner purchases from customer-demand evidence.
Track the measurement repair in [issue #32](https://github.com/laqaer/almost-lore/issues/32).
The [evaluation evidence](../docs/evidence/2026-11-14/execution.json) records the snapshot, checks, and exact access failure.

## E3 — The discussion leader’s reference

- Registered December 12, 2026. Keep the E2 window and November evaluation above unchanged. The original period now has zero matched live starts in the available processor read. This is a bounded observation, not evidence of uninterrupted availability, account coverage or zero visitors. The scheduled reporting gap in [#32](https://github.com/laqaer/almost-lore/issues/32) remains independent.
- Test a different use for the file: a teacher or reading-group leader can try a ten-minute source exercise for free, then use the existing $9 file to prepare a second discussion. The essay, source list, price, payment route, file, delivery and refund policy do not change. No contact collection or new advertising.
- Start on the first full Pacific day after the public exercise, open Checkout control and production status are verified. Window: 14 complete open days. Exclude documented downtime. Recheck distribution after seven days. Use actual dated live sessions with matching product metadata, not a rolling summary added to itself. Exclude QA, owner activity and refunds. No provider read means inconclusive, not zero.
- Success: one fulfilled, non-owner purchase in that period. Three outside starts without payment trigger a payment and delivery check. With zero starts, stop extending this reference and test a different distribution channel before making another file. Traffic alone is not sales. Roll back by reverting the classroom offer revision; no payment migration is involved.

### E3 production verification, 2026-12-12 Pacific

At 20:50 PST, Vercel production was READY on [0a59df0](https://github.com/laqaer/almost-lore/commit/0a59df0cfa9a9e0699a6e79a92a845ee6bf47645) after [#51](https://github.com/laqaer/almost-lore/pull/51). On the [live page](https://almostlore.com/dossier), Chromium at 390 and 1440 px displayed the exercise, opened the leader’s notes and showed an enabled $9 button for `poyais-working-file`. Both real [status](https://almostlore.com/api/status) reads returned 200 with live Stripe, webhook and file configured and no pause. `npm run test:e2e:ops` passed. No Checkout submission, fulfillment test or Worker deployment. These observations establish availability at verification, not continuous uptime or demand.

Day 1 starts December 13 at 00:00 Pacific. Check distribution December 20 after seven full days. Evaluate December 27 at 00:00 Pacific for December 13–26 inclusive, excluding documented downtime as registered. Use matching provider sessions from 08:00 UTC December 13 up to but not including 08:00 UTC December 27 if all days stayed open. The [reporting gap](https://github.com/laqaer/almost-lore/issues/32) means the status summary alone cannot establish zero starts.

### E3 distribution check

The [December 20 review (owner access)](https://github.com/laqaer/portfolio-ops/blob/441f4bd9ee34df056683422ccddd7185737a1fe1/reports/2026-12-20-revenue.md#L47) found **no matching live Stripe checkout starts** in the first seven days (December 13–19 Pacific). All seven stored summaries were unpaused, with successful homepage probes and untruncated ledgers. No known day to exclude. The starts count comes from the processor review, not the summaries ([#32](https://github.com/laqaer/almost-lore/issues/32)).

A separate live check on [0e66eb8](https://github.com/laqaer/almost-lore/commit/0e66eb8525fcfa0d803952e8553f5cf19b748712) confirmed that the [homepage](https://almostlore.com/) and [Poyais essay](https://almostlore.com/stories/poyais-invented-country) both offered the free exercise. In Chromium at 390 and 1440 px, the essay link opened [the exercise](https://almostlore.com/dossier), the leader’s notes expanded, and the $9 button was enabled for `poyais-working-file`. No checkout was submitted. The [read-only ops check](https://github.com/laqaer/almost-lore/blob/0e66eb8525fcfa0d803952e8553f5cf19b748712/e2e/ops.test.mjs) passed 1/1.

That verifies a route to the offer, not continuous uptime or how many teachers or reading groups reached it. Keep the offer unchanged. Apply the zero-start pivot only if the full-window processor read supports it on December 27.

### E3 final result

**Closed December 27, 2026 at 00:00 Pacific (08:00 UTC).** The target was one fulfilled, non-owner purchase. No qualifying sale was observed. The two complete Pacific weeks cover the original window without overlap:

| Live Stripe sessions matching `poyais-working-file` (owner access) | Starts | Paid |
| --- | ---: | ---: |
| [December 13–19](https://github.com/laqaer/portfolio-ops/blob/432d49dbc73f343cb9cd077621d400ccd546320c/data/scoreboard.json#L63-L70) | 0 | 0 |
| [December 20–26](https://github.com/laqaer/portfolio-ops/blob/6e661dd91efa3379455b657f3ae2834d05c07c76/data/scoreboard.json#L61-L68) | 0 | 0 |

The [December 27 review](https://github.com/laqaer/portfolio-ops/blob/3080661271580372ff329fb74f74dd264186010b/reports/2026-12-27-revenue.md#L55) found all 14 stored summaries unpaused, both probes healthy and no ledger truncation. No documented downtime excluded a day. These snapshots do not prove continuous uptime or count starts. The counts above use the hosted processor reads, not partial days or rolling daily totals.

**Decision:** Apply the zero-start rule. Stop extending this reference and test a different distribution channel before making another file. The three-start payment check did not trigger. Qualified reach was not established, so the result does not show that teachers or reading groups rejected the file.

After cutoff, the [production check](https://github.com/laqaer/almost-lore/blob/3628f2c4f2a6841344ad8d92d4dc61c66d9cdb34/e2e/ops.test.mjs) passed 1/1. Read-only GETs returned 200 for the free exercise with leader’s notes and for the support form. No checkout, support submission or deployment was needed for this decision.
