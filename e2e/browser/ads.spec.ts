import { loadEnvConfig } from "@next/env";
import { expect, test } from "@playwright/test";
import { adsensePublisherId, adsRunnableConfig, adsTxtBody } from "../../lib/ads";

loadEnvConfig(process.cwd(), false);

test("AdSense verification and ad delivery stay separate", async ({ page, request }) => {
  const seller = adsensePublisherId();
  const config = adsRunnableConfig();
  const ads = await request.get("/ads.txt");
  expect(ads.status()).toBe(200);
  expect(await ads.text()).toBe(adsTxtBody());

  const requests: string[] = [];
  await page.route(/googlesyndication\.com|doubleclick\.net|fundingchoicesmessages\.google\.com/, route => {
    requests.push(route.request().url());
    return route.abort();
  });
  for (const path of ["/", "/stories/caroline-affair", "/dossier"]) {
    await page.goto(path);
    const tag = page.locator('head meta[name="google-adsense-account"]');
    await expect(tag).toHaveCount(seller ? 1 : 0);
    if (seller) await expect(tag).toHaveAttribute("content", `ca-${seller}`);
    await expect(page.locator('script[src*="adsbygoogle.js"]')).toHaveCount(config ? 1 : 0);
    await expect(page.locator("ins.adsbygoogle")).toHaveCount(config && path !== "/dossier" ? 1 : 0);
  }
  if (!config) expect(requests).toEqual([]);
});
