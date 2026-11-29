import { SkillsGrid } from "@/components/SkillsGrid";

export default function SkillsPage() {
  return (
    <section className="container-page pt-40 pb-24">
      <h1 className="font-(--font-display)] text-4xl md:text-5xl font-semibold mb-4">
        Stack
      </h1>
      <p className="text-lg text-(--ink-muted)] mb-16">What I build with.</p>
      <SkillsGrid />
    </section>
  );
}
