import type { ReactNode } from "react";

/** Full-width color blocks that alternate down the page. */
const tones = {
  ink: "bg-[#0A0A0A] text-[#FAF9F5]",
  teal: "surface-teal",
  charcoal: "bg-[#161614] text-[#FAF9F5]",
  paper: "bg-[#FAF9F5] text-[#0A0A0A]",
  lime: "bg-[#C8FF4D] text-[#0A0A0A]",
} as const;

export default function Block({
  tone,
  id,
  children,
  className = "",
}: {
  tone: keyof typeof tones;
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-16`}>
      <div className={`mx-auto max-w-7xl px-6 py-24 md:py-96px ${className}`}>
        {children}
      </div>
    </section>
  );
}
