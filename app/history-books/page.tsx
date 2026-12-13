import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { openGraphImage, twitterWithImage } from "@/lib/metadata";
import { stories, storyPath } from "@/lib/stories";
import { collections, storyCollections } from "@/lib/stories/collections";
import { storyMedia } from "@/lib/stories/media";
import { siteUrl } from "@/lib/site";

const title = "20 history books behind strange true stories";
const description = "Find a history book for each Almost Lore essay, from the Darien scheme to Bering Island. Browse by subject and read the short story first.";
const path = "/history-books";
export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
  twitter: { ...twitterWithImage, title, description },
};

const shelves = collections.map((name, index) => ({
  name, key: `shelf-${index + 1}`,
  essays: stories.filter(story => storyCollections[story.slug] === name).map(story => ({
    ...story, books: story.sourceBook ? [story.sourceBook] : story.furtherReading ?? [],
  })).filter(story => story.books.length),
}));
const books = shelves.flatMap(shelf => shelf.essays.flatMap(essay => essay.books));

export default function Bookshelf() {
  const plate = storyMedia["forgotten-scheme"];
  return (
    <div className="shell shelves">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage",
        url: siteUrl() + path, name: title,
        mainEntity: { "@type": "ItemList", numberOfItems: books.length,
          itemListElement: books.map((book, i) => ({
            "@type": "ListItem", position: i + 1,
            item: { "@type": "Book", name: book.title, author: { "@type": "Person", name: book.author } },
          })),
        },
      }} />
      <header className="shelf-lead">
        <div>
          <p className="kicker">The Almost Lore bookshelf</p>
          <h1>History books for curious readers</h1>
          <p>Start with a free essay, then follow a witness, a historian or a second story that casts the first in a different light.</p>
          <nav aria-label="Books by subject">{shelves.map(shelf => <a href={`#${shelf.key}`} key={shelf.key}>{shelf.name} ↓</a>)}</nav>
        </div>
        <figure>
          <Image src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} unoptimized />
          <figcaption>Beach’s station beneath Broadway. <a href={plate.creditUrl}>{plate.credit}</a></figcaption>
        </figure>
      </header>
      <p className="shelf-disclosure">{books.length} books · As an Amazon Associate, Almost Lore earns from qualifying purchases. Search links may show other editions.</p>
      {shelves.map(shelf => (
        <section key={shelf.key} id={shelf.key} aria-label={shelf.name} className="shelf-section">
          <h2>{shelf.name}</h2>
          {shelf.essays.map(story => (
            <article key={story.slug} id={story.slug} className="shelf-story">
              <header>
                <p>{story.yearLabel}</p>
                <h3><Link href={storyPath(story.slug)}>{story.title}</Link></h3>
                <Link href={storyPath(story.slug)}>Read the essay →</Link>
              </header>
              <ul>{story.books.map(book => (
                <li key={book.href}>
                  <h4>{book.title}</h4>
                  <p className="shelf-author">{book.author}</p>
                  <p>{book.note}</p>
                  <div>
                    {book.publisherUrl && <a href={book.publisherUrl}>Publisher ↗</a>}
                    <a href={book.href} rel="sponsored nofollow noopener" target="_blank"
                      aria-label={book.publisherUrl ? `Search Amazon for ${book.title}` : `View ${book.title} on Amazon`}>
                      {book.publisherUrl ? "Search Amazon" : "View on Amazon"} ↗
                    </a>
                  </div>
                </li>
              ))}</ul>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
