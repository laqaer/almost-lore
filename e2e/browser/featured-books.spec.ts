import { expect, test } from "@playwright/test";

test("built home page has no Featured History Books strip and no tag=laqaer-20", async ({ request }) => {
  const homeResponse = await request.get("/");
  expect(homeResponse.status()).toBe(200);
  const html = await homeResponse.text();
  expect(html).not.toContain("Featured History Books");
  expect(html).not.toContain("tag=laqaer-20");

  const shelfResponse = await request.get("/history-books");
  expect(shelfResponse.status()).toBe(200);
  const shelfHtml = await shelfResponse.text();
  expect(shelfHtml).toContain("tag=laqaer-20");
});
