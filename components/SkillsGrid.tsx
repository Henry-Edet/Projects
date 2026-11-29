const groups: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["TypeScript", "Python", "JavaScript"] },
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Django", "FastAPI", "PostgreSQL"] },
  { title: "Data / ML", items: ["TensorFlow", "YOLO"] },
  { title: "Tools", items: ["Figma", "Git", "AWS"] },
  { title: "Writing", items: ["Fiction", "Technical Writing", "Blog Posts"] },
];

export function SkillsGrid() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="text-sm text-(--ink-muted)] mb-3">{group.title}</h3>
          <ul className="space-y-2">
            {group.items.map((item) => (
              <li key={item} className="text-lg">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
