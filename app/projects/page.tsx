"use client";

import { ProjectCard } from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { projects } from "@/lib/projects";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function ProjectsPage() {
  return (
    <section className="container-page pt-40 pb-24">
      <h1 className="font-(--font-display)] text-4xl md:text-5xl font-semibold mb-16">
        Work
      </h1>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project) => (
          <motion.div key={project.title} variants={item}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
