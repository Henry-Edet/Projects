import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPost } from "@/lib/blogger";
import { cleanBloggerHtml } from "@/lib/clean-html";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: "Post not found" };

  return { title: post.title, description: post.excerpt };
}

export default async function BloggerPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <div className="surface-teal min-h-screen">
      <article className="container-page pt-40 pb-24">
        <Link
          href="/blog"
          className="text-sm text-(--ink-muted) hover:underline underline-offset-4"
        >
          ← Back to writing
        </Link>

        <h1 className="font-display mt-8 mb-4 max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          {post.title}
        </h1>

        <time
          dateTime={post.date}
          className="mb-12 block text-sm text-(--ink-muted)"
        >
          {new Date(post.date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </time>

        <div
          className="blogger-content prose max-w-2xl [&_img]:h-auto [&_img]:max-w-full [&_iframe]:max-w-full"
          dangerouslySetInnerHTML={{ __html: cleanBloggerHtml(post.content) }}
        />
      </article>
    </div>
  );
}
