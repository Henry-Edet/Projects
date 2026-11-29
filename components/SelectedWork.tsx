import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/projects";

const FEATURED_COUNT = 3;

export default function SelectedWork() {
  return (
    <>
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold tracking-tight">
          Selected work
        </h2>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-full border border-[#FAF9F5]/15 px-5 py-2.5 text-sm text-[#FAF9F5] transition-colors hover:border-[#C8FF4D] hover:text-[#C8FF4D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF4D]"
        >
          All projects ({projects.length})
          <span
            aria-hidden
            className="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, FEATURED_COUNT).map((p, i) => (
          <ProjectCard key={p.title} index={i} {...p} />
        ))}
      </div>
    </>
  );
}
