import Image from "next/image";
import Link from "next/link";
import type { StoryPreview } from "@/lib/stories";

export function StoryCard({ story }: { story: StoryPreview }) {
  const { media } = story;
  return (
    <article className="archive-card">
      <Link href={story.href} aria-label={story.title}>
        <span className="archive-card-image">
          <Image src={media.src} alt="" width={media.width} height={media.height} unoptimized />
        </span>
        <p className="kicker">{story.yearLabel} · {story.collection}</p>
        <h3>{story.title}</h3>
      </Link>
      <p className="card-dek">{story.dek}</p>
      <p className="card-tail"><span>{story.minutes} min read</span><span aria-hidden="true">↗</span></p>
      <a className="card-image-credit" href={media.creditUrl}>{media.credit}</a>
    </article>
  );
}
