export type BlogPost = {
  id: string;
  title: string;
  url: string;
  date: string;
  excerpt: string;
  content: string;
};

type FeedEntry = {
  id: { $t: string };
  title: { $t: string };
  published: { $t: string };
  content?: { $t: string };
  summary?: { $t: string };
  link: { rel: string; href: string }[];
};

function toExcerpt(html: string, length = 150) {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > length ? `${text.slice(0, length).trimEnd()}...` : text;
}

function toPost(entry: FeedEntry): BlogPost {
  const html = entry.content?.$t ?? entry.summary?.$t ?? "";
  const id = entry.id.$t.match(/post-(\d+)/)?.[1] ?? entry.id.$t;

  return {
    id,
    title: entry.title.$t,
    url: entry.link.find((l) => l.rel === "alternate")?.href ?? "",
    date: entry.published.$t,
    content: html,
    excerpt: toExcerpt(html),
  };
}

export async function getPosts(): Promise<BlogPost[]> {
  const blogId = process.env.BLOGGER_BLOG_ID?.trim();
  const base = process.env.BLOGGER_URL?.trim().replace(/\/+$/, "");

  const feedUrl = blogId
    ? `https://www.blogger.com/feeds/${blogId}/posts/default?alt=json&max-results=50`
    : base
      ? `${base}/feeds/posts/default?alt=json&max-results=50&ncr=1`
      : null;

  if (!feedUrl) {
    console.warn("BLOGGER_BLOG_ID missing; returning no posts.");
    return [];
  }

  try {
    const res = await fetch(
      feedUrl,
      process.env.NODE_ENV === "production"
        ? { next: { revalidate: 600 } }
        : { cache: "no-store" as const },
    );
    if (!res.ok) throw new Error(`Blogger feed responded ${res.status}`);

    const type = res.headers.get("content-type") ?? "";
    if (!type.includes("json")) {
      throw new Error(
        `Expected JSON but got "${type}" from ${res.url}. ` +
          `Check the blog ID and that the blog is public.`,
      );
    }

    const data = await res.json();
    return ((data.feed?.entry ?? []) as FeedEntry[]).map(toPost);
  } catch (err) {
    console.error("Failed to load Blogger posts:", err);
    return [];
  }
}

export async function getPost(id: string): Promise<BlogPost | null> {
  const posts = await getPosts();
  return posts.find((p) => p.id === id) ?? null;
}
