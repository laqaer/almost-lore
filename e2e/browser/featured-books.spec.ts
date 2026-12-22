import { expect, test } from "@playwright/test";

test("built home page shows the Featured History Books strip with tagged links and the disclosure", async ({ request }) => {
  const homeResponse = await request.get("/");
  expect(homeResponse.status()).toBe(200);
  const html = await homeResponse.text();
  const strip = html.match(/<section[^>]*class="featured-books"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  expect(strip).toContain(">Featured History Books</h2>");
  expect(strip).toContain("As an Amazon Associate, Almost Lore earns from qualifying purchases.");
  expect(strip).toContain('href="/history-books"');

  const links = [...strip.matchAll(/<a [^>]*href="(https:\/\/www\.amazon\.com\/[^"]*)"[^>]*>/g)]
    .map(([tag, href]) => ({ tag, href: href.replaceAll("&amp;", "&") }));
  expect(links).toHaveLength(4);
  for (const { tag, href } of links) {
    expect(new URL(href).searchParams.getAll("tag")).toEqual(["laqaer-20"]);
    expect(tag).toContain('rel="sponsored nofollow noopener"');
    expect(tag).toContain('target="_blank"');
  }

  const shelfResponse = await request.get("/history-books");
  expect(shelfResponse.status()).toBe(200);
  const shelfHtml = await shelfResponse.text();
  const shelfHrefs = [...shelfHtml.matchAll(/href="(https:\/\/www\.amazon\.com\/[^"]*)"/g)]
    .map((match) => match[1].replaceAll("&amp;", "&"));
  for (const { href } of links) {
    expect(shelfHrefs).toContain(href);
  }
});
