# Almost Lore — operating state

Updated: 2026-12-27

## E3 closed · December 27

[The 14-day test](EXPERIMENTS.md#e3-final-result) missed its target of one fulfilled outside sale. Neither week had a matching checkout start or payment. We do not know how many discussion leaders saw the offer.

The daily editorial desk stopped. Keep the [free exercise](https://almostlore.com/dossier), delivery, [support and refunds](https://almostlore.com/support) available. Do not extend the paid file or create another. The separate Worker and its scheduled reconciliation are unchanged.

## Refund checks deployed · December 15

The [refund repair #34](https://github.com/laqaer/almost-lore/pull/34) is live on the separate operations Worker as of 20:20 UTC. Both served modules match [c0ed250](https://github.com/laqaer/almost-lore/commit/c0ed250334e4e50bf1f2450e5701482cebd6b6ff) byte for byte. Cloudflare reported 100% on version `60369de9`. The prior modules matched [4445fdd](https://github.com/laqaer/almost-lore/commit/4445fdded052cb2a828045daad8c7cffefdf5863). Only script content changed. The binding names and types, KV namespace, compatibility settings and 13:00 UTC schedule matched before and after.

The same local HTTP suite (`npm run test:e2e:refunds`) passed 1/4 against the previous modules and 4/4 against the new ones. Simulated full and partial refunds no longer release the file or count as paid cash. Missing refund evidence blocks delivery. An unrefunded paid session still downloads. All 17 existing tests passed.

Both production routes returned healthy status and rejected a download without a session. The read-only ops check passed against the **pre-deployment** December 15 cron result.

**December 16 · First scheduled check after deployment.** The [public status](https://almostlore.com/api/status) reported `source: cron` at `2026-12-16T13:00:34.092Z`. Both the homepage and Pig War returned HTTP 200. The untruncated `stripe_checkout_sessions` ledger reported zero paid sessions and $0 provisional live cash. [`npm run test:e2e:ops`](https://github.com/laqaer/almost-lore/blob/c4fba724b05072453375a0c4c9131dfb3dc29213/e2e/ops.test.mjs) passed 1/1 against production.

This confirms one scheduled reconciliation, not [a live purchase and refund](https://github.com/laqaer/almost-lore/issues/22). The summary omits checkout starts and a later webhook can still replace it ([#32](https://github.com/laqaer/almost-lore/issues/32)). [E3 dates and criteria](EXPERIMENTS.md#e3-production-verification-2026-12-12-pacific) are unchanged.

## E2 Evaluation Attempt, 2026-11-14

E2's evaluation is inconclusive because checkout-start evidence is unavailable.
The November 14 cron summary reports zero provisional paid sessions and cash, and omits checkout starts.
Stripe's account-list operation requires reauthentication, which prevented a direct processor export during this evaluation.
The production HTTP check passes one test with no skips.

The original success metric and zero-start pivot condition remain unverified. The evaluation date stays November 14.
Recover the original-window session counts through the measurement work in [issue #32](https://github.com/laqaer/almost-lore/issues/32).
See the [experiment evaluation](EXPERIMENTS.md#e2-evaluation-attempt-2026-11-14) and [execution evidence](../docs/evidence/2026-11-14/execution.json).

## Refund source repair, 2026-10-31

The audit reproduced refunded dossier access through local HTTP. The old guard read a refund field that PaymentIntent does not contain.
The repair reads the expanded Charge and rejects refunds or unknown refund evidence.
All four local HTTP cases and all 15 existing cases pass. The browser suite passes all 12 desktop/mobile checks.
See the [refund audit and verification receipt](../docs/audits/2026-10-31-refunds/README.md).

This is source verification. The ops Worker has not been deployed by this audit, and production refund handling remains unverified.
The owner purchase in [issue #22](https://github.com/laqaer/almost-lore/issues/22) remains deferred.
The scheduled-summary issue below remains open. Neither repair establishes E2 demand or changes its November 14 evaluation date.

## Scheduled-run Evidence Gap, 2026-10-31

The production check now fails because the latest summary comes from a webhook, not cron. The failure does not establish a scheduled-job outage.

- `/api/status` returned HTTP 200 with summary time `2026-10-30T19:10:37.252Z` and source `webhook`.
- Both page probes report HTTP 200. The ledger source remains `stripe_checkout_sessions`, with zero reported paid sessions and provisional accounting.
- `npm run test:e2e:ops` passed its freshness assertion, then failed its unconditional `source === "cron"` assertion.
- The Worker writes webhook, manual, and cron results to the same latest-summary key. A later webhook can replace scheduled-run evidence.
- The Cloudflare connector requires reauthentication, so this pass could not inspect the scheduled invocation directly.

The existing test assumes a contract that the endpoint does not provide. The owner policy requires stopping when an existing test is wrong.
This pass preserves the failed test and records the diagnosis only. No product code, configuration, payment, or deployment changed.
See [issue #32](https://github.com/laqaer/almost-lore/issues/32), the [status snapshot](../docs/evidence/2026-10-31/status.json), and the [failed check](../docs/evidence/2026-10-31/ops-e2e.log).
The [execution record](../docs/evidence/2026-10-31/execution.json) records source, scope, checks, and review.

The next repair must preserve scheduled-run evidence separately from the latest reconciliation. A webhook is not proof that cron ran.
Payment completion and paid delivery remain unverified. E1 stays closed; E2 retains its 2026-11-14 evaluation date.

## Indexing Measurement Available, 2026-10-29

Search Console access is available through the existing OpenSEO project. This supersedes the access-blocked statements below.

- A read-only inspection of the Pig War URL returned `NEUTRAL`: "Discovered - currently not indexed".
- Google lists the sitemap and referring pages. It supplies no last crawl time or canonical verdict for this URL.
- The result describes Google's stored index status. It is not a live crawl or evidence from E1's original window.
- The [inspection receipt](../docs/evidence/2026-10-29/indexing.json) confirms the [October 28 observation](../docs/evidence/2026-10-28/search-console.json) introduced by [PR #29](https://github.com/laqaer/almost-lore/pull/29).

E1 remains closed without demonstrated success. Its original deadline remains 2026-10-17 at 05:22 UTC.
The access blocker is resolved; the Pig War page is still not indexed in this inspection.
Use the connected property's measurements to choose one evidenced title or internal-link repair before adding story volume.
Do not repeat account setup or treat IndexNow acceptance as indexing.

This pass changes operating records only. It adds no story and makes no configuration change, payment, or separate deployment.
The [execution record](../docs/evidence/2026-10-29/execution.json) binds the scope, checks, review, and publication boundary.
E2 retains its 2026-11-14 evaluation date. The accounting limits in `ops/LEDGER.md` remain in force.

## Reconciliation Restored, 2026-10-19

Production acceptance is complete. This record supersedes the pending acceptance and stale-summary statements below.

- [Issue #23's acceptance receipt](https://github.com/laqaer/almost-lore/issues/23#issuecomment-6250463123) records a successful October 18 scheduled invocation on repaired version `b148a826-80ac-4950-a834-7933895dc411`.
- That invocation used three subrequests and reported zero errors. The issue is closed.
- This pass independently verified the public summary at `2026-10-18T13:00:28.914Z`, with source `cron` and ledger source `stripe_checkout_sessions`.
- Both page probes report HTTP 200. Stripe configured/live, webhook configured, and dossier stored remain true; paused remains false.
- `npm run test:e2e:ops` passes against production: one test, one pass, no skips.
- The summary reports zero paid sessions and zero cash. Accounting remains provisional, with a 100-session account-wide limit and incomplete fees and refunds.
- The summary does not report checkout starts or automatically exclude live owner purchases. It does not establish customer revenue or E2 success.

This pass changed records only. It created no checkout session or charge and made no deployment, configuration change, or discretionary purchase.
Payment completion, webhook delivery, and paid download delivery remain unverified by these read-only checks.
E1 remains closed under its original stop rule. E2 retains its 2026-11-14 evaluation date.

## Scoped Repair Authorization, 2026-10-18

The owner authorized the reviewed PR #24 reconciliation repair for the existing `almost-lore-ops` Worker only.
Authorization and acceptance evidence are tracked in [issue #23](https://github.com/laqaer/almost-lore/issues/23#issuecomment-6245756443).
Preserve secrets, KV, cron, compatibility settings, payments, DNS, and the $0 spending restriction.
The repair merged as `4445fdd` and was deployed on October 18. The existing scheduled run and read-only E2E check completed production acceptance.

## Reconciliation Failure, 2026-10-17

The October 16 daily job failed. This finding supersedes the earlier instruction to wait for that run.

- Cloudflare records `scriptThrewException` at `2026-10-16T13:00:45Z`, with 50 subrequests. October 14 and October 15 succeeded.
- The schedule remains `0 13 * * *`. The public summary remains `2026-10-15T13:00:24.091Z`, with ledger source `no_stripe_key`.
- The deployed source lists up to 100 Stripe sessions, then retrieves each session separately before writing the summary.
- Subrequest exhaustion is the leading diagnosis. The observed count matches the [Workers Free limit](https://developers.cloudflare.com/workers/platform/limits/#subrequests), but the exact exception text is unavailable.
- Worker logs were not enabled. The historical log query returned no events.
- A source repair replaces individual requests with Stripe list expansion. It preserves the existing 100-session bound and truncation warning.
- All 15 existing tests pass. A new read-only HTTP E2E check detects the stale production summary. The repair is not deployed or verified end to end.

At this historical check, deployment required the approval tracked in [issue #23](https://github.com/laqaer/almost-lore/issues/23). The scoped authorization above supersedes that hold for this repair only.
No secrets, DNS, schedules, payment settings, or infrastructure were changed. No checkout session or charge was created.
Current sales remain unknown. E2 retains its 2026-11-14 evaluation date.
E1 reaches its original 21-day deadline at 2026-10-17 05:22 UTC. This check occurred before that deadline.
## E1 Deadline Evaluation, 2026-10-18

E1 is closed without demonstrated success. Its original deadline was 2026-10-17 at 05:22 UTC. This evaluation does not extend that window.

- At approximately 03:50 UTC on October 18, the production essay returned HTTP 200.
- Google's exact-path `site:` query showed no matching organic result. Bing returned unrelated results, not indexing evidence for this URL.
- No verified indexing evidence was recorded within the original window. Search Console indexing evidence remains unavailable.
- Search absence is not proof of universal non-indexing. The experiment still fails its requirement for observed indexing or a Google result.

The original stop rule now applies. Do not add another essay in this pattern until the first can be measured.
Limit the next work to evidenced title or internal-link repairs, or indexing measurement access. See `ops/EXPERIMENTS.md` for the evaluation evidence.

## Checkout verification, 2026-10-16

This verification supersedes conflicting checkout statements below. Earlier observations remain as historical evidence.

- By 03:46 UTC, the rendered `/dossier` page showed "Pay $9 and continue to checkout".
- `/api/status` reported `stripeConfigured`, `stripeLive`, `webhookConfigured`, and `dossierStored` as true. It reported `paused` false.
- E2 is open. Use 2026-10-15 as the conservative start date and 2026-11-14 as the evaluation date.
- The exact activation time is unverified. The first browser confirmation occurred on October 15 Pacific time, which was October 16 UTC.
- The latest summary remains the cron at `2026-10-15T13:00:24.091Z`. Its ledger reports `no_stripe_key`; its zeros do not establish current sales.
- This pass created no checkout session or charge. Payment completion, webhook delivery, and paid download delivery remain unverified.
- An owner test purchase is a payment check, not E2 demand evidence or customer revenue. The existing owner task is [issue #22](https://github.com/laqaer/almost-lore/issues/22).

Check the next scheduled reconciliation after 2026-10-16 at 13:00 UTC. Do not diagnose the earlier summary as a failure before that check.
Keep E1's original metric and 2026-10-17 deadline unchanged. Do not add story volume while indexing measurement remains blocked.

## Current verification, 2026-10-03

This verification supersedes conflicting status statements below. Earlier observations remain as historical evidence.
A canonical URL identifies the preferred address for a page.

- All 23 sitemap pages returned HTTP 200. Each page allowed indexing and declared its matching canonical URL.
- All 14 sitemap images returned HTTP 200 with an image content type.
- The RSS feed at `/feed.xml` linked to all 14 stories in the sitemap.
- The sitemap excluded the checkout delivery page, `/dossier/thanks`.
- Main includes the redesign at `e81058b` and the IndexNow exclusion at `6609ffe`.
- These checks confirm crawl readiness. They do not confirm search-engine indexing.
- The latest observed worker cron ran at `2026-10-02T13:01:33.260Z`. Both monitored pages returned HTTP 200.
- Stripe and its webhook remain unconfigured. The paid experiment has not started.

Keep the indexing experiment deadline at 2026-10-17. Evaluate its original success metric at that deadline.
Do not repeat this crawl check without a content change, deployment change, or reported failure.

## Offer

Free essays of public-record historical near-misses, published at https://almostlore.com by Laqaer.

Paid offer: the Poyais working file costs $9 once. It includes Clavel's loan table and an explicit list of figures we will not adopt. The intended buyer is a reader, writer, or teacher who wants the footnote version. The channels are the essay page and organic search. Fulfillment uses a Worker request. The file body is in Cloudflare KV key `product:poyais-working-file:v1`, not in this public git repo.

## What is true

- Production is Vercel deployment `dpl_5pc6yD7MmWHv6VqGkC4yFa3ZdHLR`, commit `d67eba1`, ready after the merge. The Pig War URL returned 200 at 2026-09-26T05:22:00Z. Existing essays checked after that deploy (Fashoda, Poyais) also returned 200.
- Worker `almost-lore-ops` was published at 2026-09-26T05:10:04Z (etag `5726971306d2e6a64f7efdc1290422058513cea9f5ab2e9dfa1ebd2db9ac6fa4`). KV id `3afda249787643dd9e7483b316c03619`.
- `GET /status` at 05:15 UTC: `stripeConfigured` false, `dossierStored` true, version `2026-09-26`, 9494 bytes, `spendCapUsd` 0, paused false.
- `POST /checkout` without a Stripe key returned 503 “Checkout is not open” and created no charge. While paused, the same post returned 503 “Checkout paused”.
- One unattended cron fire was observed: `latestSummary.at` `2026-09-26T05:13:45.407Z`, `source` `cron`, homepage 200, Pig War 404, ledger `no_stripe_key` and `liveCashCents` 0. That used a one-minute probe schedule. At 05:16:11 UTC the schedule was replaced with `0 13 * * *`. The daily schedule is configured and has not fired yet.
- A manual `POST /ops/run` at 2026-09-26T05:35:58Z overwrote that day’s summary after production was live: Pig War 200, homepage 200, `liveCashCents` 0. That run is manual, not a second unattended fire. The next unattended run is the 13:00 UTC cron.
- Support storage was exercised, then the operator test note was deleted. It is not an open customer request.
- No accounts, no ads, no affiliate IDs, no newsletter.
- `hello@almostlore.com` has no MX. The support form is the working contact path.
- Card checkout is closed until `STRIPE_SECRET_KEY` is present on the worker. After the deploy, headless Chrome’s settled DOM on `/dossier` contained “Card checkout is not connected yet” and did not contain “Pay $9 and continue to checkout”. `POST https://almostlore.com/api/checkout` returned 503 “Checkout is not open”. `/api/status` on the production domain matches the worker. `/support` posts through that rewrite; the operator test note was removed. `/terms` states the $9 price and the 14-day refund.
- Discretionary spend authorized for this mandate: $0. Stripe MCP authentication was attempted and timed out. No secret was invented.

## Runtime

Worker `almost-lore-ops` on the Laqaer Products Cloudflare account.

- `GET /status` — owner-visible health, ledger, whether Stripe and the file are present.
- `GET /health` — liveness.
- Cron `0 13 * * *` UTC — probes the homepage and the Pig War URL, reconciles Stripe if a key exists, writes `summary:YYYY-MM-DD`. Same-day runs overwrite that key. No customer email is sent.
- Pause: `POST /ops/pause` with `Authorization: Bearer` the ops token. Resume: `POST /ops/resume`.
- Stop without the token: Cloudflare dashboard → Workers & Pages → `almost-lore-ops` → delete the cron or the script. Account `de80edcd32893f7153e5b793ad8317f9`.

States to keep distinct: one probe cron has fired unattended. The daily 13:00 UTC cron is configured, not yet observed. A manual `/ops/run` is not an unattended run. This is not a claim that the business runs 24/7.

## Next action

IndexNow maintenance, 2026-09-30: removed `/dossier/thanks` from the submission list because the checkout delivery page declares `noindex`. Verified the dry-run payload retains 23 public URLs, including all 14 essays, and omits the delivery page. No live submission was made; this is not evidence of indexing or revenue.

No distribution test is open. The homepage and essay were already part of E3. The [social drafts](../docs/social-launch.md) require an approved account and copy; no such approval is recorded. Resume editorial work only for a different, permitted channel with a reachable audience, a way to measure exposure, a fixed end date and a stop rule. Test that channel before considering another file.

Issue #23 is complete. Use `npm run test:e2e:ops` for read-only freshness checks; do not create another monitoring loop.
Track the incorrect cron-only assertion and missing scheduled-run evidence in [issue #32](https://github.com/laqaer/almost-lore/issues/32). Keep the test unchanged pending correction.
Use only fresh Stripe-backed summaries, with the accounting limits above. Do not treat historical pre-activation zeros as current sales evidence.
E1 remains closed without demonstrated success by its original deadline. Later OpenSEO measurements and the bounded E2 processor read do not move either window.
Sales tax configuration remains unverified.

## 2026-12-12 — Source activity

See [E3](EXPERIMENTS.md#e3--the-discussion-leaders-reference) for the new test and the bounded original-window evidence. The November evaluation is historical. No change to ledger, fulfillment or Worker deployment. A source merge is not a verified experiment start.
