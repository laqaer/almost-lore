import { adsensePublisherId } from "@/lib/ads";
import type { Metadata, Viewport } from "next";
import { Fraunces, Newsreader, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { FeedNavigation } from "@/components/feed-navigation";
import { SiteHeader } from "@/components/site-header";
import { AdsScript } from "@/components/ads-script";
import { JsonLd } from "@/components/json-ld";
import { ogImage, openGraphImage } from "@/lib/metadata";
import { websiteJsonLd } from "@/lib/schema";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";
import "./editorial.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif-body",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans-body",
  display: "swap",
});

const title = "Almost Lore — Strange history. True stories.";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f4eb" },
    { media: "(prefers-color-scheme: dark)", color: "#17221d" },
  ],
};

const publisherId = adsensePublisherId();

export const metadata: Metadata = {
  other: publisherId ? { "google-adsense-account": `ca-${publisherId}` } : {},
  metadataBase: new URL(siteUrl()),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.publisher }],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: `${site.name} — stories` }],
    },
  },
  openGraph: {
    ...openGraphImage,
    url: siteUrl(),
    title,
    description: site.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${fraunces.variable} ${sourceSans.variable}`}
    >
      <body className="font-sans antialiased">
        <JsonLd data={websiteJsonLd()} />
        <FeedNavigation />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <AdsScript />
      </body>
    </html>
  );
}
