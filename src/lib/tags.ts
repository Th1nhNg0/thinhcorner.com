import type { CollectionEntry } from "astro:content";

// Display names for tag slugs; unknown slugs fall back to the slug itself.
export const TAG_LABELS: Record<string, string> = {
  ai: "AI",
  business: "Business & economics",
  games: "Games",
  history: "History",
  law: "Law",
  personal: "Personal",
  programming: "Programming",
  science: "Science & tech",
};

export const tagLabel = (tag: string) => TAG_LABELS[tag] ?? tag;

type Post = CollectionEntry<"writing">;

/**
 * Published posts that share the most tags with `post`, newest first on ties.
 * With `lang`, posts in that language come first, and others only fill the gaps.
 */
export function getRelatedPosts(
  post: Post,
  all: Post[],
  { limit = 3, lang }: { limit?: number; lang?: string } = {},
) {
  const tags = new Set(post.data.tags);
  const sameLang = (p: Post) => (lang && (p.data.lang ?? "en") === lang ? 1 : 0);
  return all
    .filter((p) => p.id !== post.id && !p.data.draft)
    .map((p) => ({ p, score: p.data.tags.filter((t) => tags.has(t)).length }))
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        sameLang(b.p) - sameLang(a.p) ||
        b.score - a.score ||
        b.p.data.date.valueOf() - a.p.data.date.valueOf(),
    )
    .slice(0, limit)
    .map(({ p }) => p);
}
