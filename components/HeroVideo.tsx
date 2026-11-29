"use client";

// import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed hero with a background video.
 * - Video is muted, looped, inline, no audio track.
 * - Static poster is used for reduced-motion, data-saver users,
 *   or if the video fails to load or play.
 * - The only entrance animation on the whole page lives here.
 */
export default function HeroVideo() {
  const reduce = useReducedMotion();
  const [allowVideo, setAllowVideo] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;
    setAllowVideo(!conn?.saveData);
  }, []);

  const playVideo = allowVideo && !reduce && !failed;

  // React does not reliably set the `muted` attribute, and browsers only
  // autoplay muted video, so set it on the element and call play() ourselves.
  useEffect(() => {
    const v = videoRef.current;
    if (!playVideo || !v) return;
    v.muted = true;
    v.play().catch(() => setFailed(true));
  }, [playVideo]);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.8,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-[#0A0A0A]">
      {/* Media layer */}
      {playVideo ? (
        <video
          ref={videoRef}
          onError={() => setFailed(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/video/natureVid.mp4"
          aria-hidden="true"
        >
          <source src="/video/natureVid.mp4" type="video/webm" />
          <source src="/video/natureVid.mp4" type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/video/natureVid.mp4"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%]"
        />
      )}

      {/* Dark tint: heavier at the bottom where the text sits */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.6)_45%,rgba(10,10,10,0.45)_100%)]"
      />

      <div className="mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:pb-24">
        <motion.h1
          {...rise(0.1)}
          className="font-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.95] tracking-tight text-[#FAF9F5]"
        >
          Henry Edet
        </motion.h1>
        <motion.p
          {...rise(0.25)}
          className="mt-6 max-w-[48ch] text-xl text-[#FAF9F5]/90 md:text-2xl"
        >
          Solutions Architect | AWS Certified | Building for PE-Backed SaaS |
          Cloud, DevOps & AI Systems
        </motion.p>
        <motion.div
          {...rise(0.4)}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          {/* <Link
            href="/#work"
            className="rounded-full bg-[#C8FF4D] px-7 py-3.5 font-medium text-[#0A0A0A] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF4D]"
          >
            View work →
          </Link> */}
          <a
            href="/files/Henry_Edet_CV.pdf"
            download
            className="text-[#FAF9F5] underline underline-offset-4 decoration-[#C8FF4D] hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF4D]"
          >
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}
