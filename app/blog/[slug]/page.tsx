import { notFound } from "next/navigation";
import path from "path";
import fs from "fs/promises";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import GiscusComments from "@/components/Giscus";

export async function generateStaticParams() {
  const postsDir = path.join(process.cwd(), "app/blog/posts");
  try {
    const files = await fs.readdir(postsDir);
    return files.map((file) => ({
      slug: file.replace(/\.mdx?$/, ""),
    }));
  } catch (error) {
    console.error("Error reading posts directory:", error);
    return [];
  }
}

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPost({ params }: Props) {
  const resolvedParams = await params;
  const postPath = path.join(
    process.cwd(),
    "app/blog/posts",
    `${resolvedParams.slug}.mdx`,
  );

  try {
    const file = await fs.readFile(postPath, "utf8");
    const { content, data } = matter(file);

    return (
      <div className="surface-teal min-h-screen">
        <article className="container-page pt-40 pb-24 max-w-2xl">
          <time className="text-sm text-(--ink-muted)]">
            {new Date(data.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <h1 className="font-(--font-display)] text-3xl md:text-4xl font-semibold mt-2 mb-10">
            {data.title}
          </h1>
          <div className="prose prose-invert max-w-none">
            <MDXRemote source={content} />
          </div>
          <div className="mt-16 pt-8 border-t border-(--border)]">
            <GiscusComments />
          </div>
        </article>
      </div>
    );
  } catch (err) {
    console.log("Error reading post file:", err);
    return notFound();
  }
}
