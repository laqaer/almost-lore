# Editorial overhaul, 2026-10-28

This change improves the existing collection of 14 essays. It adds no new essays.
The homepage, story cards, and reading pages use one editorial design with a Caroline cover story and an editor's shortlist.
The reconciliation retains the compass, drawn rules, keyboard focus effects, and static further-reading blocks from [PR #28](https://github.com/laqaer/almost-lore/pull/28).
Reduced-motion preferences keep those decorations still.
All 14 essays have revised introductions or summaries. Existing routes, source notes, and factual limits remain in place.

## Reader changes

- Search the collection by title, summary, year, or topic. Combine search with three topic filters, then reset both controls.
- Open section links from the desktop contents list or the mobile contents panel.
- Copy a story's canonical link. If clipboard access fails, use the displayed link field.
- Continue to related stories from the end of an essay.
- Follow the collection through its RSS feed. The working-file and source links remain available.

Image credits remain visible on story cards, the cover, and article images. Credits identify later depictions and contextual photographs.
The Double Eagle II credit names Mike Peel, states CC BY-SA 4.0, and identifies the later successful crossing.

## Archival additions

Three locally stored images extend existing essays:

| Essay | Added image | Source |
| --- | --- | --- |
| Poyais | Advertised Black River port, 1822 | John Carter Brown Library |
| Beach's subway | Railway plan and air machinery, 1870 | Scientific American |
| Pig War | San Juan Island government reservations, 1860 | U.S. National Archives |

The [image credits](../public/images/CREDITS.md) record source links, licenses, dimensions, and factual limits.
The Poyais view is promotional. The San Juan map records the later joint occupation.
Article metadata and the sitemap include these images.

## Measurement and experiment limits

Search Console's daily report records 53 impressions and 0 clicks from 2026-09-27 through 2026-10-24.
The [saved response](evidence/2026-10-28/search-console.json) was retrieved on 2026-10-28. It does not measure total visits or conversions.
The [social launch drafts](social-launch.md) promote existing essays. No post has been sent.

The [experiment record](../ops/EXPERIMENTS.md) remains authoritative. E1's deadline stays 2026-10-17; its result remains closed without demonstrated success.
Keep the original restriction on new story volume until the first essay can be measured. This overhaul does not restart E1.
E2's evaluation date remains 2026-11-14. Local browser checks do not establish customer demand or revenue.

## Local verification

The latest completed local run passed these checks:

| Command | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | 15 tests passed |
| `npm run build` | Static export completed |
| `npm run test:e2e` | 10 browser tests passed |
| `npx wrangler@4.135.0 deploy --dry-run` | Static hosting bundle passed; no deployment |

The browser suite drives the exported site in desktop and mobile Chromium.
It checks search, filters, reset, navigation, copying links, image delivery, section links, and horizontal overflow.
Final source verification passed at `090adfc0a0aee828c5846fde66714e151cef6246`.
The RSS regression reproduced failed feed requests and a browser transition error before the fixes. It passes unchanged after both corrections.
The feed uses native document navigation and skips only its HTML-to-XML page transition.
Desktop and mobile visual checks cover light, dark, normal motion, and reduced motion.
The [hosted static-export check](https://github.com/laqaer/almost-lore/actions/runs/40654848666) passed on the final candidate.
Local command logs are retained in `.verification/2026-10-28/`.

## Release record and deployment boundary

| Stage | Status |
| --- | --- |
| Implementation | Complete |
| Related issue | No separate issue; the pull request tracks this owner-requested change |
| Candidate | [`090adfc`](https://github.com/laqaer/almost-lore/commit/090adfc0a0aee828c5846fde66714e151cef6246) |
| Pull request | [#29](https://github.com/laqaer/almost-lore/pull/29) |
| Merge | [PR #29](https://github.com/laqaer/almost-lore/pull/29), [`38bfb4c`](https://github.com/laqaer/almost-lore/commit/38bfb4c3c7f89db03f1a15ea7065e8d6cbb01c39) |
| Production deployment | Vercel Git integration; `dpl_EjFPrjTQ5Qg2BRwZVBXa2RN3oCiP` reached `READY` |
| Deployed revision | [`b14c92d`](https://github.com/laqaer/almost-lore/commit/b14c92d63ab2b7f48c468f6a502323d9062e359c); source receipt after the merge, with the same application files |
| Production verification | Passed on `https://almostlore.com` at 2026-10-28 08:23 UTC |

The website deploys through Vercel. The Cloudflare Worker `almost-lore-ops` deploys separately.
A website deployment does not publish the Worker. This change makes no ops deployment claim.
See the [deployment procedure](../README.md#deployment) and [operating state](../ops/STATE.md).

## Production acceptance

All 23 sitemap pages returned HTTP 200 with matching canonical URLs. All 34 checked assets returned HTTP 200, including 17 sitemap images.
The homepage contained the new cover and collection text. Live image URLs identified deployment `dpl_EjFPrjTQ5Qg2BRwZVBXa2RN3oCiP`.
Desktop and mobile Chromium passed search, story navigation, link copying, gallery delivery, RSS navigation, and overflow checks. Neither run reported a runtime error.
The first gallery probe used an exact unversioned URL. Vercel adds a deployment query parameter; the corrected probe verifies the exact pathname and decoded image.

The [production response record](evidence/2026-10-28/production-check.json) contains every checked page and asset URL.
The [release evidence](evidence/2026-10-28/release.json) records the candidate, merge, deployment, and check results.
The [Vercel deployment](https://vercel.com/laqaers-projects/almost-lore/EjFPrjTQ5Qg2BRwZVBXa2RN3oCiP) is the production build used for acceptance.

`npm run indexnow` submitted 23 public URLs after acceptance. IndexNow returned HTTP 200.
Submission acceptance does not establish indexing or traffic growth. No social post has been published.
This release does not verify payment completion or paid download delivery.

## Chrome cleanup, 2026-11-01

The October record above still describes that release. Current pages no longer draw the compass, the plate edge, or the short rust rules on headings.

The shared chrome drops these tells:

- Tight tracking on Fraunces titles.
- Italic used as decoration in the masthead, the home lines, the footer, and the story margin.
- The boxed cover label, the numbered shortlist kickers, and the year chip on each archive image. The year stays in the card kicker.
- The front-page fade-in, the compass stroke, and the drawn rules.
- The four-stop cover scrim. One dark veil remains so the title stays readable on the photograph.
- Filled filter chips. The same collection buttons remain. The selected one is underlined.

Fraunces still sets titles. Newsreader still sets essays. Hairline rules still separate the nav, the shortlist, the sources, and the footer. Reading progress, page transitions, and the image hover stay. The story breadcrumb, source notes, further reading, questions, and ads markup stay. Essay text is unchanged.

If this decorative chrome comes back, or if the deploy of this change is broken, revert it by 2026-12-01. This note does not deploy the site and does not submit IndexNow.

## Holiday price note, 2026-11-25

Poyais (`poyais-invented-country`), the Bering Island winter (`bering-island-winter`), and the Darien scheme (`darien-scheme`) tell a reader to check the Amazon price on the day they look. Each further-reading link on those essays says Check today’s price. A line under the list says holiday prices change daily. The Associates disclosure is unchanged. The other seven essays with book links are unchanged. `updated` on those three essays is 2026-11-25. That date is the visible date and the Article JSON-LD `dateModified`. This note does not deploy the site.

## SEO metadata, 2026-11-26

Task FLEET-SEO-20261126 has no separate GitHub issue. The change is pull request [#44](https://github.com/laqaer/almost-lore/pull/44). The behavior is commit [`d483be5`](https://github.com/laqaer/almost-lore/commit/d483be5ce5b5c51a8cb5ca48a2006dc18c5bfa0a).

`vercel.json` permanently redirects every path on `www.almostlore.com` to the same path on `almostlore.com`. The rule matches only the host `www.almostlore.com`.

Contact, friends, and support titles describe those pages. The San Francisco fog summary is shorter. Contact uses ContactPage JSON-LD. Friends and support use WebPage JSON-LD. Essay paragraphs are unchanged.

Local checks ran against the static export. `npm run build` completed. Built titles are 38, 39, and 45 characters on `/contact`, `/friends`, and `/support`. The fog meta description is 159 characters. Its Open Graph and Twitter descriptions match that text. `npm run test:e2e` passed 14 tests. The suite serves the static export at `127.0.0.1:4322`. The host redirect runs on Vercel after deploy.

A production GET of `https://www.almostlore.com/` returned 200 before this change.

| Stage | Status |
| --- | --- |
| Implementation | Complete in the pull request |
| Merge | Not merged |
| Website deployment | Not deployed |
| Hosted redirect check | Not run |
| Ops Worker | Unchanged |

This note does not deploy the site and does not submit IndexNow. A website deployment does not publish `almost-lore-ops`.

## Story answers, 2026-12-03

Task MOGUL-AIO-GSC-001 has no separate GitHub issue. The change is pull request [#47](https://github.com/laqaer/almost-lore/pull/47). Commit [`1b7eb7f`](https://github.com/laqaer/almost-lore/commit/1b7eb7f0110d680e507e8599265458db43157d6e) added the summaries and questions. The corrected wording is the text in those three story files on the pull request. The Bering Island summary places the island about a hundred miles off the coast the crew wanted. The questions do not mention the essay file.

Three essays open with a short summary under the dek and a Questions block. The pages are `/stories/venezuelan-crisis-1895`, `/stories/aqua-tofana-myth-vs-record`, and `/stories/bering-island-winter`. Each Questions block emits FAQPage JSON-LD from the same questions and answers. Titles, deks, essay paragraphs, and source notes on those pages are unchanged. The Venezuela source-book link and Associates disclosure are unchanged. Only those three essays have a summary. `updated` on those three essays is 2026-12-03. That date is the visible byline, the Article JSON-LD `dateModified`, the Open Graph modified time, and the sitemap `lastModified`. AdSense stays off.

Local checks ran against the static export of that commit. `npm ci`, `npx playwright install chromium`, `npm run build`, and `npm run test:e2e` completed. The suite passed 18 tests on desktop and mobile Chromium. After `updated` moved to 2026-12-03, `npm run build` and `npm run test:e2e` passed again. The rebuilt pages show that date in the byline, Article `dateModified`, Open Graph modified time, and sitemap `lastmod`. Playwright serves the export at `127.0.0.1:4322` and leaves the ops Worker untouched.

| Stage | Status |
| --- | --- |
| Implementation | Complete in the pull request |
| Local static-export verification | Passed on `1b7eb7f` |
| Merge | Not merged |
| Website deployment | Not deployed |
| Production check | Not run |
| Ops Worker | Unchanged |

This note does not deploy the site and does not submit IndexNow. A website deployment does not publish `almost-lore-ops`.

## Story-first homepage, 2026-12-12

[PR #49](https://github.com/laqaer/almost-lore/pull/49) · [reader revision](https://github.com/laqaer/almost-lore/commit/198705db303a911993679f7cf8e8c85598f756aa) · [hosted checks](https://github.com/laqaer/almost-lore/pull/49/checks)

Lead with the illustrated story, not an introduction to the publication. Keep the essay free and show the $9 file price before the reader follows the link. One image-and-title link per card leaves the image credit separate.

Against main at 593d2a5, the cover moved from y=456 to 122 and the bottom of the read prompt from y=982 to 642 at 390 × 844. The prompt fit on 2 of 6 screens before and 6 of 6 after (320, 390, 768, 1024, 1440 and 1920 px wide). Local Chromium checks covered all 14 stories and 42 related cards. Build, lint, types, 20 browser tests, 15 unit tests, four local refund checks and the read-only production status check passed.

These are layout and navigation results, not a readership or sales measurement ([#32](https://github.com/laqaer/almost-lore/issues/32)). See the PR for merge and live verification. The ops Worker and checkout are unchanged.

## Poyais source exercise, 2026-12-12

[Source revision](https://github.com/laqaer/almost-lore/commit/3281793ba1ca7f26156b59bff58225fe9da5562e) · [E3 criteria](../ops/EXPERIMENTS.md#e3--the-discussion-leaders-reference) · [measurement issue](https://github.com/laqaer/almost-lore/issues/32).

The activity and its keyboard-accessible notes remain available with card payments paused. The unchanged Checkout component owns availability. Local lint, unit checks, static build, typecheck, desktop and phone Playwright, production status GET and local refund checks passed. The browser test stubs status and intercepts checkout. No payment was attempted. Merging the static site does not deploy the ops Worker. Verify the Vercel production revision and public page before starting E3.

## Page types and dossier description, 2026-12-14

Fleet checks R18 and R13 have no separate GitHub issue. The change is pull request [#58](https://github.com/laqaer/almost-lore/pull/58). The behavior is commit [`9e359f1`](https://github.com/laqaer/almost-lore/commit/9e359f11aec6fea69c6ff2dd6cbfeefb6552a086).

`/about` adds an AboutPage JSON-LD block with the page name, the page description, url `https://almostlore.com/about`, and isPartOf the site WebSite. The Organization block stays. `/dossier` is one exercise and one optional file, so the new block is WebPage. Its url is `https://almostlore.com/dossier`, and isPartOf points at the same WebSite. The dossier meta description is 150 characters. Open Graph and Twitter use that text. Story text is unchanged.

`npm ci`, `npx playwright install chromium`, `npm run build`, and `npm run test:e2e` completed. The suite passed 30 tests on desktop and mobile Chromium. The new test reads the built `/about` and `/dossier` HTML and requires AboutPage, WebPage, and a dossier meta description of 160 characters or fewer. Playwright serves the export at `127.0.0.1:4322`.

| Stage | Status |
| --- | --- |
| Implementation | Complete in [#58](https://github.com/laqaer/almost-lore/pull/58) |
| Local static-export verification | Passed, 30 Playwright tests |
| Merge | Not merged |
| Website deployment | Not deployed |
| Ops Worker | Unchanged |

This note does not deploy the site and does not submit IndexNow. A website deployment does not publish `almost-lore-ops`.

## Featured History Books, 2026-12-22

Task MOGUL-AL-HOME-CTA-001 has no separate GitHub issue. The change is pull request [#61](https://github.com/laqaer/almost-lore/pull/61). The behavior is commit [`b9fcbe3`](https://github.com/laqaer/almost-lore/commit/b9fcbe365919a8bcf26417a824e5875d787f129d). The homepage now shows a `Featured History Books` strip after the reading desk. The strip lists four books by title and author. Each title uses the Amazon URL already published on `/history-books`, with `tag=laqaer-20`, `rel="sponsored nofollow noopener"`, and `target="_blank"`. The four books are the first book listed for the Caroline affair, Poyais, Bering Island, and Venezuela essays, in that order. The strip shows `As an Amazon Associate, Almost Lore earns from qualifying purchases.` and links to `/history-books`. The reading desk and its `All 20 books` link stay in place. Essay text is unchanged.

`lib/history-books.ts` owns the bookshelf list. `/history-books` reads its three shelves and 20 books from that module. The homepage reads the four featured books from the same module.

Local checks used the static export. `npm run lint` reported the existing `public/illustration.js` warnings and no errors. `npm run typecheck`, `npm test` (17 tests), `npm run build`, and `npm run test:e2e` (32 desktop and mobile tests) passed. `e2e/browser/featured-books.spec.ts` reads built `/` HTML. It requires the heading, the disclosure, the `/history-books` link, and four Amazon links with `tag=laqaer-20` and `rel="sponsored nofollow noopener"`. Each of those hrefs must also appear on built `/history-books` HTML. `npm run test:e2e:refunds` passed 4 local Worker checks. Helper launch on port 4321 still expects the old home `h1` `Come down the rabbit hole.` The current `h1` is `The night the Caroline burned`, so that launch timed out. The heading mismatch predates this change.

| Stage | Status |
| --- | --- |
| Implementation | Complete on the pull request branch |
| Local static-export verification | Lint, typecheck, unit tests, build, 32 browser tests, and 4 refund checks passed |
| Pull request | [#61](https://github.com/laqaer/almost-lore/pull/61) |
| Merge | Not merged |
| Website deployment | Not deployed. Production stays unchanged until merge and deploy. |
| Ops Worker | Unchanged |

This note does not deploy the site and does not submit IndexNow. A website deployment does not publish `almost-lore-ops`.

## Removed Featured History Books, 2026-12-29

Task MOGUL-AL-HOME-REVERT-001 removes the homepage `Featured History Books` strip added by pull request [#61](https://github.com/laqaer/almost-lore/pull/61). That pull request landed as squash commit [`0e66eb8`](https://github.com/laqaer/almost-lore/commit/0e66eb8525fcfa0d803952e8553f5cf19b748712). A full `git revert` of that commit applied cleanly. It would also restore the inline `/history-books` list and delete `lib/history-books.ts`. This change keeps that module and leaves `/history-books` rendering unchanged.

The homepage no longer shows the strip. Built `/` HTML contains no `Featured History Books` and no `tag=laqaer-20`. The homepage had no `laqaer-20` link before #61, and none remains after this removal. `/history-books` and inner-page Amazon links keep `tag=laqaer-20`. `lib/history-books.ts` still owns the bookshelf list. The unused `featuredHistoryBooks` export is gone. Essay text is unchanged.

Local checks used the static export. `npm run lint` reported the existing `public/illustration.js` warnings and no errors. `npm run typecheck`, `npm test` (17 tests), `npm run build`, and `npm run test:e2e` (32 desktop and mobile tests) passed. `e2e/browser/featured-books.spec.ts` reads built `/` HTML and requires that it contain no `Featured History Books` and no `tag=laqaer-20`. The same test requires built `/history-books` HTML to contain `tag=laqaer-20`. This note does not deploy the site and does not submit IndexNow. A website deployment does not publish `almost-lore-ops`.

| Stage | Status |
| --- | --- |
| Implementation | Complete on the pull request branch |
| Local static-export verification | Lint, typecheck, unit tests, build, and 32 browser tests passed |
| Merge | Not merged |
| Website deployment | Not deployed. Production stays unchanged until merge and deploy. |
| Ops Worker | Unchanged |

## December 30 · The Niagara cover

The edition line introduces the archive and links to its stories on larger screens. The phone version keeps the existing archive links. The cover pairs the credited historical print with the question raised in the story. The print depicts a disputed plunge, so the teaser only describes the documented raid and trial. One link covers the illustration and the reading prompt.

The owner requested this update directly. There is no separate tracking issue. [PR #65](https://github.com/laqaer/almost-lore/pull/65) contains [the verified website changes](https://github.com/laqaer/almost-lore/commit/344a9f8fef252bc4bad61509b30a4b6178468ba2). The [GitHub export check](https://github.com/laqaer/almost-lore/actions/runs/52887150920) passed, including both reader profiles with the standard timeout.

The local production build, type check, 17 policy tests and four refund fixtures passed. Lint had no errors and eight existing warnings in the illustration script. All 32 local browser tests passed with an extended local timeout after two initial phone screenshot timeouts. Screens at 320, 390, 768, 1280 and 1440 CSS pixels showed the cover and the reading action without horizontal overflow.

At verification this was a preview awaiting merge and production deployment. This change leaves the essays, purchase flow and separate operations Worker untouched.

## Link previews, 2026-12-30

The homepage and default social preview now share the Caroline illustration and the archive's editorial line. The print is a later depiction. Its credit and provenance remain in the story media catalog. This follows [the new cover in #65](https://github.com/laqaer/almost-lore/pull/65) at [b0ed242](https://github.com/laqaer/almost-lore/commit/b0ed24297614c9cdec540daf0b1799f0d8681fcc).

The static export gives the image an extensionless path. Vercel sets the PNG response type on that path alone. The browser suite checks the exported labels, paths and image bytes. Verify the live response type and image on the published domain separately. This change covers the public website only. Payment, analytics and the operations Worker stay outside the release.
