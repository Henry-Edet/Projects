import profilePic from "@/app/public/images/henry.png";
import Image from "next/image";
import Link from "next/link";

const experience = [
  {
    date: "Jan 2024",
    role: "Core Contributing Software Engineer",
    org: "Flagmint",
    bullets: [
      "Built a feature flag and dark launch platform used by teams at scale.",
      "Designed and implemented microservices across diverse stacks.",
      "I helped build the platform which supports real-time WebSocket notifications for asynchronous operations.",
    ],
    stack: "TypeScript · FastAPI · Redis · PostgreSQL · AWS",
  },
  {
    date: "September 2025",
    role: "Independent Software Engineer",
    org: "Bellissimo",
    bullets: [
      "Built an AI-powered salon platform with automated bookings, integrated payments, and a chat assistant that handles client inquiries when the owner can't.",
      "Designed and implemented the backend and frontend of the platform.",
    ],
    stack: "NestJs · RenderAPI · TypeScript · PostgreSQL · AWS",
  },
  {
    date: "May 2024",
    role: "Independent Software Engineer",
    org: "Sign-to-Text-Speech",
    bullets: [
      "Built an accessibility model translating sign language into text and speech.",
      "Designed and implemented the backend and frontend of the platform.",
    ],
    stack: "Python · TensorFlow · FastAPI · OpenCV · CNN/RNN",
  },
  {
    date: "Sep 2023",
    role: "Software Intern",
    org: "Near East Robotics Lab",
    bullets: [
      "Built a library management system and its PostgreSQL backend.",
      "Collaborated across teams to ship on schedule.",
    ],
    stack: "Python · Django · FastAPI · PostgreSQL",
  },
  {
    date: "Feb 2024",
    role: "Co-Founder",
    org: "CodeCrafters (Near East University)",
    bullets: [
      "Founded a tech community to give new students the guidance they lacked and give returning students a way to give back.",
      "Organized events and hackathons, including CodeCrafters Orientation, our first public event, and built a delivery drone with the team.",
    ],
    stack: "Leadership · React · Arduino · SolidWorks",
  },
];

export default function AboutMe() {
  return (
    <div className="surface-teal min-h-screen">
      <section className="container-page pt-40 pb-24">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 md:gap-16 items-start mb-20">
          <div className="relative w-40 h-40 rounded-md overflow-hidden">
            <Image
              src={profilePic}
              alt="Henry Edet"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="max-w-[65ch]">
            <h1 className="font-(--font-display)] text-4xl md:text-5xl font-semibold mb-6">
              About
            </h1>
            <p className="text-lg text-(--ink-muted)]">
              I&apos;m a software engineer and AWS Certified Solutions Architect
              with 5+ years building enterprise-level systems as an independent
              engineer and product builder — the kind that have to hold up when
              real users, real money, and real deadlines are involved. Most of
              my work sits at the intersection of architecture and delivery.
              I&apos;ve designed microservices across diverse stacks, mentored
              engineers, cut product delivery time, and shipped products
              end-to-end — from first commit to paying users. Working
              independently for five years taught me something most engineers
              learn late: good architecture is as much about people and process
              as it is about tech. For the past two years I&apos;ve been a core
              contributor to Flagmint, a feature flag and dark launch platform —
              building the kind of tooling that lets teams release to production
              safely and gradually. I also built Bellissimo, an AI-powered salon
              platform with automated bookings, integrated payments, and a chat
              assistant that handles client inquiries when the owner
              can&rsquo;t. And Sign-to-Text-Speech, an accessibility model
              translating sign language into text and speech. I co-founded{" "}
              <Link
                href="https://codecrafters.rweru.com"
                className="underline text-(--ink)] hover:text-(--accent)]"
              >
                CodeCrafters
              </Link>
              , a tech community at Near East University, where I&apos;ve
              mentored engineers and led teams through hackathons and hardware
              builds. Lately I&apos;ve been going deeper into a space I think is
              under-served: how private equity shapes SaaS and IT. PE-backed
              companies inherit technical debt, fragmented tooling, and
              aggressive growth targets — and very few engineers understand that
              world well enough to architect for it. I&apos;m building tools in
              that gap. AWS Certified (Solutions Architect Associate). Python
              automation. Systems that scale and make sense. I&apos;m open to
              Solutions Architect and senior engineering roles in Ireland, the
              UK, and the US — particularly in SaaS, cloud, and PE-backed
              environments. I&apos;m a Nigerian citizen currently based in TRNC
              and will require sponsorship; I&apos;m happy to discuss relocation
              and timelines openly.
            </p>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="font-(--font-display)] text-2xl font-semibold mb-8">
            Experience
          </h2>
          <div className="space-y-12">
            {experience.map((entry) => (
              <div
                key={entry.org}
                className="grid md:grid-cols-[8rem_1fr] gap-4 md:gap-10"
              >
                <div className="text-sm text-(--ink-muted)]">{entry.date}</div>
                <div className="max-w-[65ch]">
                  <h3 className="font-medium mb-2">
                    {entry.role} — {entry.org}
                  </h3>
                  <ul className="space-y-1 text-(--ink-muted)] mb-3 list-disc list-inside">
                    {entry.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <p className="text-sm text-(--ink-muted)]">{entry.stack}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-(--font-display)] text-2xl font-semibold mb-4">
              Education
            </h2>
            <p className="text-(--ink-muted)]">
              B.Eng. Software Engineering — Near East University, Mersin 10,
              Turkey
            </p>
          </div>
          <div>
            <h2 className="font-(--font-display)] text-2xl font-semibold mb-4">
              Certifications
            </h2>
            <ul className="space-y-1 text-(--ink-muted)]">
              <li>AWS Certified Solutions Architect – Associate</li>
              <li>Python (Udemy)</li>
              <li>Automate the Boring Stuff with Python (Udemy)</li>
            </ul>
          </div>
        </div>

        <p className="text-sm text-(--ink-muted)] mt-20 pt-8 border-t border-(--border)]">
          Outside of engineering, I write fiction.
        </p>
      </section>
    </div>
  );
}
