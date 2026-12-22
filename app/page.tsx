import Script from "next/script";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { StoryArchive } from "@/components/story-archive";
import { featuredHistoryBooks } from "@/lib/history-books";
import { stories, storyPreview } from "@/lib/stories";
import { carolineAffairStory } from "@/lib/stories/caroline-affair";
import { forgottenSchemeStory } from "@/lib/stories/forgotten-scheme";
import { pigWarStory } from "@/lib/stories/pig-war";
import { poyaisStory } from "@/lib/stories/poyais";

export const metadata: Metadata = {
  title: { absolute: "Almost Lore | Strange but true stories from history" },
  description: "Read short histories of lost expeditions, border disputes and remarkable schemes. Find the records behind each story and a book to read next.",
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
};

export default function HomePage() {
  const lead = storyPreview(carolineAffairStory);
  const poyais = storyPreview(poyaisStory);
  const picks = [poyais, storyPreview(pigWarStory), storyPreview(forgottenSchemeStory)];
  const file = poyaisStory.dossier;

  return (
    <div className="shell">
      <Script src="/illustration.js" strategy="afterInteractive" />
      <section className="front-page" aria-label="Featured stories">
        <div className="cover-story">
          <Link href={lead.href} className="cover-link" aria-label="Read the Caroline affair">
            <Image src={lead.media.src} alt={lead.media.alt} width={lead.media.width} height={lead.media.height} preload sizes="(min-width: 1000px) 65vw, 100vw" unoptimized />
            <div className="cover-shade" />
            <div className="cover-copy">
              <p className="kicker">1837 · The Niagara frontier</p>
              <h1>The night the <i>Caroline</i> burned</h1>
              <p>{lead.dek}</p>
              <span className="cover-cta">Read the Caroline affair <span aria-hidden="true">↗</span><span>{lead.minutes} min read</span></span>
            </div>
          </Link>
          <p className="cover-image-credit"><a href={lead.media.creditUrl} rel="noopener">{lead.media.credit}</a></p>
        </div>
        <aside id="editors-picks" className="editors-picks">
          <div className="picks-heading"><h2>Editors’ picks</h2></div>
          {picks.map((story) => (
            <Link className="shortlist-story" key={story.href} href={story.href} aria-label={story.title}>
              <span className="shortlist-image">
                <Image src={story.media.src} alt="" width={story.media.width} height={story.media.height} unoptimized sizes="130px" />
              </span>
              <div>
                <p className="kicker">{story.collection}</p>
                <h3>{story.title}</h3>
                <span className="read-time">{story.minutes} min read <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
          ))}
          <Link className="text-link shortlist-all" href="#stories">Explore all {stories.length} stories <span aria-hidden="true">↗</span></Link>
        </aside>
      </section>
      <section className="reading-desk" aria-label="Reading room">
        <h2><Image src="/pocket-watch.webp" alt="" width={220} height={260} unoptimized className="pocket-watch" />From the bookshelf</h2>
        <p>Two ships wrecked in 1741. Two crews with very different accounts of survival. Read Bering’s winter alongside <i>The Wager</i>.</p>
        <Link href="/history-books#bering-island-winter">See the pairing →</Link>
        <Link href="/history-books">All 20 books →</Link>
      </section>
      <section className="featured-books" aria-labelledby="featured-books-title">
        <h2 id="featured-books-title">Featured History Books</h2>
        <ul>{featuredHistoryBooks.map(book => (
          <li key={book.href}>
            <a href={book.href} rel="sponsored nofollow noopener" target="_blank"
              aria-label={book.publisherUrl ? `Search Amazon for ${book.title}` : `View ${book.title} on Amazon`}>
              {book.title} <span aria-hidden="true">↗</span>
            </a>
            <p>{book.author}</p>
          </li>
        ))}</ul>
        <p>As an Amazon Associate, Almost Lore earns from qualifying purchases.</p>
        <Link href="/history-books">See the full reading list →</Link>
      </section>
      <AdSlot />
      <StoryArchive stories={stories.map(storyPreview)} />
      {file && (
        <section className="dossier-feature" aria-labelledby="dossier-title">
          <div className="dossier-art">
            <Image src={poyais.media.src} alt={poyais.media.alt} width={poyais.media.width} height={poyais.media.height} unoptimized />
            <span>Bank of Poyais, c. 1820s · <a href={poyais.media.creditUrl}>{poyais.media.credit}</a></span>
          </div>
          <div className="dossier-copy">
            <h2 id="dossier-title">{file.label}</h2>
            <p>{file.note}</p>
            <div>
              <Link className="button-dark" href={poyais.href}>Read the free essay <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href={file.href}>See what’s inside <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
