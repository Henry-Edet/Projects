import profilePic from "@/app/public/images/henry.png";
import Image from "next/image";
import Block from "./Block";

/** Framed portrait beside a pull quote, on the deep teal surface. */
export default function PortraitQuote() {
  return (
    <Block tone="teal" id="about-teaser">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20">
        {/* Cream frame, like a printed photo */}
        <div className="mx-auto w-full max-w-md bg-[#FAF9F5] p-2 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]">
          <div className="relative aspect-4/5 w-full">
            <Image
              src={profilePic}
              alt="Portrait of Henry Edet"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        <figure>
          <span
            aria-hidden="true"
            className="block h-12 font-[Georgia,'Times_New_Roman',serif] text-8xl font-bold leading-[0.8] text-[#C8FF4D] select-none"
          >
            &ldquo;
          </span>

          <div className="relative mt-6 mb-14 w-fit">
            <blockquote className="max-w-[22ch] font-display text-[clamp(1.75rem,3.2vw,3rem)] font-medium leading-[1.2] tracking-tight">
              An enlightened mind is simply an unstoppable force.
            </blockquote>
            <span
              aria-hidden="true"
              className="absolute -bottom-14 right-0 h-12 font-[Georgia,'Times_New_Roman',serif] text-8xl font-bold leading-[0.8] text-[#C8FF4D] select-none"
            >
              &rdquo;
            </span>
          </div>
          <figcaption className="mt-10">
            <span className="block font-medium">Henry P. Edet</span>
            <span className="block text-sm text-(--ink-muted)">
              Software engineer &amp; solutions architect
            </span>
          </figcaption>
        </figure>
      </div>
    </Block>
  );
}
