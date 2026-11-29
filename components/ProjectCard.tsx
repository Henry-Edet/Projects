"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { MouseEvent } from "react";
import type { Project } from "@/lib/projects";

type Props = Project & { index?: number };

export function ProjectCard({
  title,
  description,
  tags,
  repo,
  live,
  index = 0,
}: Props) {
  const reduce = useReducedMotion();

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          delay: (index % 3) * 0.12,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      whileHover={
        reduce ? undefined : { y: -6, transition: { duration: 0.25 } }
      }
      viewport={{ once: true, amount: 0.25 }}
      onMouseMove={onMove}
      className="group relative flex h-full flex-col overflow-hidden rounded-md border border-(--border) bg-(--bg-raised) p-6 transition-colors duration-300 hover:border-(--accent)"
    >
      {/* cursor-following glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(200,255,77,0.10), transparent 70%)",
        }}
      />

      <div className="relative flex flex-1 flex-col">
        <span className="mb-6 font-mono text-xs text-(--ink-muted)">
          {String(index + 1).padStart(2, "0")}
        </span>

        <h3 className="mb-2 line-clamp-2 wrap-break-words text-xl font-semibold">
          {title}
        </h3>
        <p className="mb-6 line-clamp-3 text-sm text-(--ink-muted)">
          {description}
        </p>

        <div className="mb-6 mt-auto flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-(--border) px-2 py-1 text-xs text-(--ink-muted)"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-5 text-sm">
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 underline decoration-(--accent) underline-offset-4"
            >
              View code
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          )}
          {live && (
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 underline decoration-(--accent) underline-offset-4"
            >
              Live site
              <span
                aria-hidden
                className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          )}
          {!repo && !live && (
            <span className="text-(--ink-muted)">Details coming soon</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
