import Image from "next/image";

type Item = {
  name: string;
  detail?: string;
  logo?: { src: string; alt: string; width: number; height: number };
};

const items: Item[] = [
  {
    name: "AWS Certified",
    detail: "Solutions Architect – Associate",
    logo: { src: "/logos/aws.svg", alt: "AWS", width: 66, height: 40 },
  },
  {
    name: "B.Eng. Software Engineering",
    detail: "Near East University",
    logo: {
      src: "/logos/neu.png",
      alt: "Near East University",
      width: 40,
      height: 40,
    },
  },
  {
    name: "Founder, CodeCrafters",
    logo: {
      src: "/logos/codecrafters.png",
      alt: "CodeCrafters",
      width: 70,
      height: 40,
    },
  },
  {
    name: "Flagmint",
    detail: "Contributing Engineer · EU Hosted, GDPR Compliant",
  },
  {
    name: "Belissimo",
    detail: "Solo Engineer · iOS & Android",
    logo: {
      src: "/logos/belissimo.png",
      alt: "Belissimo",
      width: 25,
      height: 40,
    },
  },
  {
    name: "Sign-to-Text-Speech",
    detail: "Solo Engineer · AI Model",
  },
];

function Logo({ item, hidden = false }: { item: Item; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="flex h-10 shrink-0 items-center gap-3 pr-16"
    >
      {item.logo ? (
        <Image
          src={item.logo.src}
          alt={hidden ? "" : item.logo.alt}
          width={item.logo.width}
          height={item.logo.height}
          unoptimized
          className="h-10 w-auto opacity-70"
        />
      ) : null}
      <div className="leading-tight">
        <p
          className={
            item.logo
              ? "text-sm font-medium text-[#FAF9F5]"
              : "text-lg font-semibold tracking-tight text-[#FAF9F5]"
          }
        >
          {item.name}
        </p>
        {item.detail && <p className="text-xs text-[#8F8F88]">{item.detail}</p>}
      </div>
    </li>
  );
}

export default function CredentialsStrip() {
  return (
    <section
      aria-label="Credentials"
      className="border-y border-white/10 bg-[#0A0A0A] text-[#FAF9F5]"
    >
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="overflow-hidden mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <ul className="flex w-max animate-marquee hover:paused motion-reduce:animate-none">
            {items.map((item) => (
              <Logo key={item.name} item={item} />
            ))}
            {/* duplicate set makes the loop seamless */}
            {items.map((item) => (
              <Logo key={`dup-${item.name}`} item={item} hidden />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
