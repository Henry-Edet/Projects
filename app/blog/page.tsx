export const revalidate = 3600;
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import { getPosts } from "@/lib/blogger";

type Post = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  url?: string;
  slug?: string;
  isLocal: boolean;
};

function getLocalPosts(): Post[] {
  const postsDir = path.join(process.cwd(), "app/blog/posts");
  if (!fs.existsSync(postsDir)) return [];

  return fs
    .readdirSync(postsDir)
    .filter((filename) => /\.mdx?$/.test(filename))
    .map((filename) => {
      const filePath = path.join(postsDir, filename);
      const { data } = matter(fs.readFileSync(filePath, "utf8"));

      return {
        id: filename,
        slug: filename.replace(/\.mdx?$/, ""),
        title: data.title ?? filename,
        date: data.date ? new Date(data.date).toISOString() : "",
        excerpt: data.excerpt ?? "",
        isLocal: true,
      };
    });
}

export default async function BlogPage() {
  const bloggerPosts = await getPosts();
  const localPosts = getLocalPosts();

  const allPosts: Post[] = [
    ...bloggerPosts.map((p) => ({
      id: p.id,
      title: p.title,
      date: p.date,
      excerpt: p.excerpt,
      url: `/blog/blogger/${p.id}`,
      isLocal: false,
    })),
    ...localPosts,
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="surface-teal min-h-screen">
      <div className="container-page pt-40 pb-24">
        <h1 className="font-display text-4xl md:text-5xl font-semibold mb-16">
          Writing
        </h1>

        <div className="space-y-10 max-w-2xl">
          {allPosts.map((post) => (
            <article key={post.id} className="border-b border-(--border) pb-10">
              <Link
                href={post.isLocal ? `/blog/${post.slug}` : (post.url ?? "#")}
              >
                <h2 className="text-xl font-medium mb-2 hover:text-(--accent) transition-colors">
                  {post.title}
                </h2>

                {post.excerpt && (
                  <p className="text-(--ink-muted) mb-3">{post.excerpt}</p>
                )}

                {post.date && (
                  <time
                    dateTime={post.date}
                    className="text-sm text-(--ink-muted)"
                  >
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                )}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
