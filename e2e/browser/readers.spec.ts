import { test as base, expect, type Page } from "@playwright/test";
import { stories } from "../../lib/stories";
import { aquaTofanaStory } from "../../lib/stories/aqua-tofana";
import { beringStory } from "../../lib/stories/bering";
import { darienStory } from "../../lib/stories/darien";
import { fashodaStory } from "../../lib/stories/fashoda";
import { pigWarStory } from "../../lib/stories/pig-war";
import { poyaisStory } from "../../lib/stories/poyais";
import { trentAffairStory } from "../../lib/stories/trent-affair";
import { venezuelanCrisisStory } from "../../lib/stories/venezuelan-crisis";
import type { Story } from "../../lib/stories/types";

const test = base.extend<{ runtimeCheck: void }>({
  runtimeCheck: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await use();
    expect(errors, "The reader should not encounter a client-side exception").toEqual([]);
  }, { auto: true }],
});

async function expectDeliveredImages(page: Page) {
  const images = page.locator("main img");
  expect(await images.count()).toBeGreaterThan(0);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }
}

async function expectNoHorizontalOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth),
  );
}

test("archive search, collections, and reset help readers find a story", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary", exact: true }).getByRole("link", { name: "The stories", exact: true }).click();
  const archive = page.getByRole("region", { name: "Story archive" });
  await expect(archive).toBeInViewport();
  const cards = archive.getByRole("article");
  const total = await cards.count();
  expect(total).toBe(stories.length);
  await expect(cards.locator('a[href^="/stories/"]')).toHaveCount(total);
  await expect(cards.locator('a[href^="https://"]')).toHaveCount(total);

  await archive.getByRole("searchbox", { name: "Search stories" }).fill("Poyais");
  await expect(cards).toHaveCount(1);
  await expect(cards.getByRole("link").filter({ has: page.getByRole("heading", { level: 3 }) })).toHaveAttribute("href", "/stories/poyais-invented-country");
  await archive.getByRole("searchbox", { name: "Search stories" }).fill("");

  for (const [label, path] of [
    ["Strange schemes", "/stories/poyais-invented-country"],
    ["Close calls", "/stories/pig-war-san-juan"],
    ["Into the unknown", "/stories/bering-island-winter"],
  ]) {
    const filter = archive.getByRole("button", { name: label, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute("aria-pressed", "true");
    await expect(cards.locator(`a[href="${path}"]`).last()).toBeVisible();
    expect(await cards.count()).toBeGreaterThan(0);
    expect(await cards.count()).toBeLessThan(total);
  }

  await archive.getByRole("searchbox", { name: "Search stories" }).fill("no-such-archive-story");
  await expect(cards).toHaveCount(0);
  await expect(archive.getByRole("status")).toContainText("0 stories");
  await archive.getByRole("button", { name: /Reset filters/ }).click();
  await expect(cards).toHaveCount(total);
  await expect(archive.getByRole("searchbox", { name: "Search stories" })).toHaveValue("");
  await expect(archive.getByRole("button", { name: "All stories", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expectNoHorizontalOverflow(page);
});

test("the first screen offers a story and the paid file is distinct from the free essay", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByText("Strange history, told from the records")).toBeVisible();
  await expect(page.locator(".cover-link img")).toHaveJSProperty("complete", true);
  expect(await page.locator(".cover-link img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  const cover = page.getByRole("region", { name: "Featured stories" });
  await expect(cover.getByRole("heading", { level: 1, name: /Caroline/ })).toBeInViewport({ ratio: 1 });
  await expect(cover.getByText("Read the Caroline affair", { exact: false })).toBeInViewport({ ratio: 1 });
  const offer = page.getByRole("region", { name: "The Poyais working file" });
  await expect(offer.getByRole("link", { name: /free/i })).toHaveAttribute("href", "/stories/poyais-invented-country");
  await expect(offer).toContainText("$9");
  await expect(offer).toContainText("free ten-minute exercise");
  await offer.getByRole("link", { name: "See what’s inside" }).click();
  await expect(page).toHaveURL(/\/dossier$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Poyais working file");
});

test("a group can use the exercise while payments are paused, and see the existing offer when open", async ({ page }) => {
  let paused = true;
  const checkoutRequests: string[] = [];
  await page.route("**/api/checkout", (route) => {
    checkoutRequests.push(route.request().url());
    return route.abort();
  });
  await page.route("**/api/status", (route) => route.fulfill({ json: { stripeConfigured: true, paused } }));
  await page.goto("/dossier");
  const exercise = page.getByRole("region", { name: "What can a loan notice prove?" });
  await expect(exercise.getByRole("listitem")).toHaveCount(3);
  await expect(exercise.getByRole("list")).toHaveCSS("list-style-type", "decimal");
  await expect(page.getByText(/Checkout is paused/)).toBeVisible();
  await expect(page.getByRole("button", { name: /Pay .9/ })).toHaveCount(0);
  const notes = exercise.getByText(/The notice shows/);
  await expect(notes).toBeHidden();
  await exercise.locator("summary").press("Enter");
  await expect(notes).toBeVisible();
  await expectNoHorizontalOverflow(page);
  paused = false;
  await page.reload();
  const form = page.locator('form[action="/api/checkout"]');
  await expect(form.getByRole("button", { name: "Pay $9 and continue to checkout" })).toBeVisible();
  await expect(form.locator('input[name="product"]')).toHaveValue("poyais-working-file");
  await page.getByRole("link", { name: "Read the refund terms" }).click();
  await expect(page.locator("#refunds")).toBeInViewport();
  expect(checkoutRequests).toHaveLength(0);
});

test("a reader opens the cover, copies its canonical link, and continues to another story", async ({ page, context, isMobile }, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("region", { name: "Featured stories" }).getByRole("link", { name: "Read the Caroline affair", exact: true }).click();
  await expect(page).toHaveURL(/\/stories\/caroline-affair$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("On sources.", { exact: true })).toBeVisible();
  await expectDeliveredImages(page);
  await expectNoHorizontalOverflow(page);

  if (isMobile) {
    await page.locator("summary").filter({ hasText: "In this story" }).click();
    const contents = page.getByRole("navigation", { name: "Story sections", exact: true });
    await expect(contents).toBeVisible();
    const section = contents.getByRole("link").first();
    const fragment = await section.getAttribute("href");
    expect(fragment).toMatch(/^#section-/);
    await section.click();
    await expect(page).toHaveURL(new RegExp(`${fragment}$`));
    await expect(page.locator(fragment!)).toBeInViewport();
  }

  await page.getByRole("button", { name: "Copy link", exact: true }).first().click();
  await expect(page.getByRole("status").filter({ hasText: "Link copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("https://almostlore.com/stories/caroline-affair");

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: testInfo.outputPath("story.png"), fullPage: true });
  const next = page.getByRole("navigation", { name: "More stories", exact: true }).getByRole("article").getByRole("link").filter({ has: page.getByRole("heading", { level: 3 }) }).first();
  const title = await next.getByRole("heading").innerText();
  const href = await next.getAttribute("href");
  expect(href).not.toBe("/stories/caroline-affair");
  await next.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
});

test("archival images load on the collection and an illustrated essay", async ({ page }, testInfo) => {
  await page.goto("/");
  await expectDeliveredImages(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: testInfo.outputPath("homepage.png"), fullPage: true });

  const archive = page.getByRole("region", { name: "Story archive" });
  await archive.getByRole("searchbox", { name: "Search stories" }).fill("Poyais");
  await archive.getByRole("article").getByRole("link").filter({ has: page.getByRole("heading", { level: 3 }) }).click();
  await expect(page).toHaveURL(/\/stories\/poyais-invented-country$/);
  await expectDeliveredImages(page);
  expect(await page.locator("main figure").count()).toBeGreaterThan(1);
  await expectNoHorizontalOverflow(page);
});

test("primary navigation stays usable and pages fit the viewport", async ({ page }) => {
  await page.goto("/");
  const primary = page.getByRole("navigation", { name: "Primary", exact: true });
  await expectNoHorizontalOverflow(page);
  for (const link of await primary.getByRole("link", { includeHidden: true }).all()) {
    await expect(link).toBeVisible();
    const box = await link.boundingBox();
    expect(box?.width).toBeGreaterThan(0);
  }

  await primary.getByRole("link", { name: "Our approach", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.getByRole("link", { name: "Almost Lore home", exact: true }).click();
  await expect(page).toHaveURL("http://127.0.0.1:4322/");
  await primary.getByRole("link", { name: "Get in touch", exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("further-reading essays show the same questions on the page and in FAQPage data", async ({ page }) => {
  for (const story of [poyaisStory, darienStory, fashodaStory, trentAffairStory, pigWarStory]) {
    await page.goto(`/stories/${story.slug}`);
    await expect(page.getByRole("heading", { name: "Questions", exact: true })).toBeVisible();
    const html = await page.content();
    expect(html).toContain('"@type":"Article"');
    const faqScript = html
      .match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)
      ?.find((script) => script.includes('"@type":"FAQPage"'));
    if (!story.faq) throw new Error(`${story.slug} has no questions`);
    if (!faqScript) throw new Error(`${story.slug} FAQPage script`);
    const faqPage = JSON.parse(faqScript.replace(/^<script type="application\/ld\+json">/, "").replace(/<\/script>$/, "")) as {
      "@type": string;
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(faqPage["@type"]).toBe("FAQPage");
    expect(faqPage.mainEntity.map((item) => item.name)).toEqual(story.faq.map((item) => item.question));
    expect(faqPage.mainEntity.map((item) => item.acceptedAnswer.text)).toEqual(story.faq.map((item) => item.answer));
    for (const item of story.faq) {
      await expect(page.getByText(item.question, { exact: true })).toBeVisible();
      await expect(page.getByText(item.answer, { exact: true })).toBeVisible();
    }
  }

  await page.goto("/stories/caroline-affair");
  expect(await page.content()).not.toContain("FAQPage");
  await expect(page.getByRole("heading", { name: "Questions", exact: true })).toHaveCount(0);
});

test("three essays show a summary and a FAQPage with the same questions", async ({ page }) => {
  const answered: Story[] = [venezuelanCrisisStory, aquaTofanaStory, beringStory];
  for (const story of answered) {
    await page.goto(`/stories/${story.slug}`);
    if (!story.summary || !story.faq) throw new Error(`${story.slug} summary and questions`);
    await expect(page.locator("header.story-heading").getByText(story.summary, { exact: true })).toBeVisible();
    const faq = page.locator("#faq");
    await expect(faq.getByRole("heading", { name: "Questions", exact: true })).toBeVisible();
    await expect(faq.locator("li")).toHaveCount(story.faq.length);
    const html = await page.content();
    expect(html).toContain('"@type":"Article"');
    const faqScript = html
      .match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)
      ?.find((script) => script.includes('"@type":"FAQPage"'));
    if (!faqScript) throw new Error(`${story.slug} FAQPage script`);
    const faqPage = JSON.parse(faqScript.replace(/^<script type="application\/ld\+json">/, "").replace(/<\/script>$/, "")) as {
      "@type": string;
      mainEntity: { "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } }[];
    };
    expect(faqPage["@type"]).toBe("FAQPage");
    expect(faqPage.mainEntity).toHaveLength(story.faq.length);
    expect(faqPage.mainEntity.map((item) => item["@type"])).toEqual(story.faq.map(() => "Question"));
    expect(faqPage.mainEntity.map((item) => item.name)).toEqual(story.faq.map((item) => item.question));
    expect(faqPage.mainEntity.map((item) => item.acceptedAnswer["@type"])).toEqual(story.faq.map(() => "Answer"));
    expect(faqPage.mainEntity.map((item) => item.acceptedAnswer.text)).toEqual(story.faq.map((item) => item.answer));
    for (const item of story.faq) {
      await expect(faq.getByText(item.question, { exact: true })).toBeVisible();
      await expect(faq.getByText(item.answer, { exact: true })).toBeVisible();
    }
  }
});

test("the footer opens a valid RSS document without failed feed requests", async ({ page }) => {
  const failedFeedResponses: { url: string; status: number }[] = [];
  page.on("response", (response) => {
    if (new URL(response.url()).pathname.startsWith("/feed.xml") && !response.ok()) {
      failedFeedResponses.push({ url: response.url(), status: response.status() });
    }
  });
  await page.goto("/");
  const feedNavigation = page.waitForResponse((response) =>
    new URL(response.url()).pathname === "/feed.xml" && response.request().isNavigationRequest(),
  );
  await page.getByRole("navigation", { name: "Footer", exact: true }).getByRole("link", { name: "Follow via RSS ↗", exact: true }).click();
  const response = await feedNavigation;
  await expect(page).toHaveURL(/\/feed\.xml$/);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^(?:application|text)\/(?:rss\+)?xml\b/i);

  const feed = await page.evaluate((xml) => {
    const document = new DOMParser().parseFromString(xml, "text/xml");
    return {
      parseError: Boolean(document.querySelector("parsererror")),
      root: document.documentElement.tagName,
      title: document.querySelector("channel > title")?.textContent,
      entries: [...document.querySelectorAll("channel > item")].map((item) => ({
        title: item.querySelector("title")?.textContent?.trim(),
        link: item.querySelector("link")?.textContent,
      })),
    };
  }, await response.text());
  expect(feed.parseError).toBe(false);
  expect(feed.root).toBe("rss");
  expect(feed.title).toBe("Almost Lore");
  expect(feed.entries.length).toBeGreaterThan(3);
  for (const entry of feed.entries) {
    expect(entry.title).toBeTruthy();
    expect(entry.link).toMatch(/^https:\/\/almostlore\.com\/stories\/.+/);
  }
  expect(feed.entries.map((entry) => entry.link)).toContain("https://almostlore.com/stories/poyais-invented-country");
  expect(failedFeedResponses).toEqual([]);
});

test("llms.txt lists the further-reading essays as plain text", async ({ request }) => {
  const response = await request.get("/llms.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/plain\b/);
  const body = await response.text();
  expect(body.startsWith("# Almost Lore\n")).toBe(true);
  expect(body).toContain("\n> Original longform on public-record historical near-misses and weird history.\n");
  expect(body).toContain("\n## Stories\n");
  expect(body.toLowerCase()).not.toContain("amazon.com");
  expect(body).not.toContain("laqaer-20");

  const tagged = stories.filter((story) => {
    const books = [...(story.furtherReading ?? []), ...(story.sourceBook ? [story.sourceBook] : [])];
    return books.some((book) => book.href.includes("tag=laqaer-20"));
  });
  const urls = [...body.matchAll(/https:\/\/almostlore\.com\/stories\/[a-z0-9-]+/g)].map((match) => match[0]);
  expect(urls.slice().sort()).toEqual(tagged.map((story) => `https://almostlore.com/stories/${story.slug}`).sort());
  for (const story of tagged) {
    expect(body).toContain(`- [${story.title}](https://almostlore.com/stories/${story.slug}): ${story.dek}`);
  }
  for (const story of stories) {
    if (tagged.includes(story)) continue;
    expect(body).not.toContain(`https://almostlore.com/stories/${story.slug}`);
  }
});

test("the Venezuela essay shows its source book once, above the body", async ({ page }) => {
  await page.goto("/stories/venezuelan-crisis-1895");
  const callout = page.getByRole("complementary", { name: "Source book" });
  await expect(callout).toBeVisible();
  const link = callout.getByRole("link", { name: "The Venezuelan Boundary Controversy" });
  await expect(link).toHaveAttribute("href", "https://www.amazon.com/dp/1313429082?tag=laqaer-20");
  await expect(link).toHaveAttribute("rel", "sponsored nofollow noopener");
  await expect(callout).toContainText("Grover Cleveland");
  await expect(callout).toContainText("Cleveland’s account of the boundary dispute between Venezuela and British Guiana, and of the American intervention in 1895.");
  await expect(callout).toContainText("As an Amazon Associate, Almost Lore earns from qualifying purchases.");
  await expect(page.locator('a[href="https://www.amazon.com/dp/1313429082?tag=laqaer-20"]')).toHaveCount(1);
  await expect(page.getByText("Further reading", { exact: true })).toHaveCount(0);
  await expect(page.locator(".prose-lore p").first()).toContainText(/^On 17 December 1895, President Grover Cleveland asked Congress to fund a boundary commission\./);
  const order = await page.evaluate(() => {
    const byline = document.querySelector(".story-byline");
    const callout = document.querySelector(".source-book");
    const hero = document.querySelector(".story-hero");
    const prose = document.querySelector(".prose-lore");
    if (!byline || !callout || !hero || !prose) return false;
    const follows = (earlier: Element, later: Element) => (earlier.compareDocumentPosition(later) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    return follows(byline, callout) && follows(callout, hero) && follows(hero, prose);
  });
  expect(order).toBe(true);

  await page.goto("/stories/caroline-affair");
  await expect(page.getByText("Further reading", { exact: true })).toBeVisible();
  await expect(page.getByRole("complementary", { name: "Source book" })).toHaveCount(0);
  await expect(page.locator('a[href="https://www.amazon.com/dp/0817351582?tag=laqaer-20"]')).toHaveCount(1);
});

test("the Darien byline reaches both disclosed books without visiting the retailer", async ({ page }) => {
  await page.goto("/stories/darien-scheme");
  await page.getByRole("link", { name: /Books on this story/ }).click();
  const shelf = page.getByRole("complementary", { name: "Further reading" });
  await expect(shelf).toBeInViewport();
  await expect(shelf).toContainText("As an Amazon Associate, Almost Lore earns from qualifying purchases.");
  await expect(shelf.getByRole("link")).toHaveCount(2);
  for (const book of darienStory.furtherReading!) {
    const link = shelf.getByRole("link", { name: `View ${book.title} on Amazon`, exact: true });
    await expect(link).toHaveAttribute("href", book.href);
    await expect(link).toHaveAttribute("rel", "sponsored nofollow noopener");
    await expect(shelf).toContainText(book.note);
  }
  await expectNoHorizontalOverflow(page);
});

test("the bookshelf pairs every story with disclosed books and links back to reading", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "All 20 books", exact: false }).click();
  await expect(page).toHaveURL(/\/history-books$/);
  await expect(page.locator(".shelf-story")).toHaveCount(stories.length);
  await expect(page.locator(".shelf-disclosure")).toContainText("As an Amazon Associate");
  const books = page.locator(".shelf-story a[rel~=sponsored]");
  await expect(books).toHaveCount(20);
  const urls = await books.evaluateAll(links => links.map(a => (a as HTMLAnchorElement).href));
  expect(new Set(urls).size).toBe(20);
  for (const raw of urls) {
    const url = new URL(raw);
    expect(url.host).toBe("www.amazon.com");
    expect(url.searchParams.getAll("tag")).toEqual(["laqaer-20"]);
  }
  await expectNoHorizontalOverflow(page);
  await page.locator("#forgotten-scheme").getByText("Read the essay", { exact: false }).click();
  await expect(page).toHaveURL(/\/stories\/forgotten-scheme$/);
  await expect(page.locator("#books")).toContainText("The Secret Subway");
});

test("the shared cover has a readable label and a 1200 by 630 PNG", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /Almost Lore.*Caroline/);
  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    const src = await page.locator(selector).getAttribute("content");
    const path = new URL(src!).pathname;
    expect(path).toBe("/opengraph-image");
    const response = await page.request.get(path);
    expect(response.ok()).toBeTruthy();
    const bytes = await response.body();
    expect(bytes.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1200, 630]);
  }
});
