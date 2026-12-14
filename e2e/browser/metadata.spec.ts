import { expect, test } from "@playwright/test";

function jsonLd(html: string): Record<string, unknown>[] {
  const blocks: Record<string, unknown>[] = [];
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    blocks.push(JSON.parse(match[1]) as Record<string, unknown>);
  }
  return blocks;
}

function metaContent(html: string, name: string): string | null {
  const patterns = [
    new RegExp(`<meta\\s[^>]*(?:name|property)="${name}"[^>]*content="([^"]*)"`, "i"),
    new RegExp(`<meta\\s[^>]*content="([^"]*)"[^>]*(?:name|property)="${name}"`, "i"),
  ];
  for (const pattern of patterns) {
    const found = html.match(pattern);
    if (found) {
      return found[1]
        .replaceAll("&amp;", "&")
        .replaceAll("&quot;", '"')
        .replaceAll("&#39;", "'")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">");
    }
  }
  return null;
}

test("built about and dossier pages name their type", async ({ request }) => {
  const aboutResponse = await request.get("/about");
  expect(aboutResponse.status()).toBe(200);
  const about = jsonLd(await aboutResponse.text()).find((block) => block["@type"] === "AboutPage");
  expect(about).toMatchObject({
    name: "About Almost Lore",
    url: "https://almostlore.com/about",
    isPartOf: { "@type": "WebSite", name: "Almost Lore", url: "https://almostlore.com" },
  });
  expect(about?.description).toEqual(expect.any(String));

  const dossierResponse = await request.get("/dossier");
  expect(dossierResponse.status()).toBe(200);
  const dossierHtml = await dossierResponse.text();
  const dossier = jsonLd(dossierHtml).find((block) => block["@type"] === "WebPage");
  expect(dossier).toMatchObject({
    name: "The Poyais working file",
    url: "https://almostlore.com/dossier",
    isPartOf: { "@type": "WebSite", name: "Almost Lore", url: "https://almostlore.com" },
  });

  const description = metaContent(dossierHtml, "description");
  expect(description).toEqual(expect.any(String));
  expect(description?.length).toBeLessThanOrEqual(160);
  expect(metaContent(dossierHtml, "og:description")).toBe(description);
  expect(metaContent(dossierHtml, "twitter:description")).toBe(description);
  expect(dossier?.description).toBe(description);
});
