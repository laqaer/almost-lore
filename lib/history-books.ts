import { getStory, stories, type Story } from "@/lib/stories";
import { collections, storyCollections } from "@/lib/stories/collections";

export function storyBooks(story: Story) {
  return story.sourceBook ? [story.sourceBook] : story.furtherReading ?? [];
}

export const historyBookShelves = collections.map((name, index) => ({
  name, key: `shelf-${index + 1}`,
  essays: stories.filter(story => storyCollections[story.slug] === name).map(story => ({
    ...story, books: storyBooks(story),
  })).filter(story => story.books.length),
}));

export const historyBooks = historyBookShelves.flatMap(shelf => shelf.essays.flatMap(essay => essay.books));

export const featuredHistoryBooks = ["caroline-affair", "poyais-invented-country", "bering-island-winter", "venezuelan-crisis-1895"]
  .map(slug => storyBooks(getStory(slug)!)[0]);
