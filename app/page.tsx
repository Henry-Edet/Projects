import Link from "next/link";
import SelectedWork from "@/components/SelectedWork";
import HeroVideo from "@/components/HeroVideo";
import CredentialsStrip from "@/components/CredentialsStrip";
import PortraitQuote from "@/components/PortraitQuote";
import Block from "@/components/Block";

export default function Home() {
  return (
    <>
      <HeroVideo />
      <CredentialsStrip />

      <Block tone="charcoal" id="work">
        <SelectedWork />
      </Block>

      <PortraitQuote />

      <Block tone="charcoal" id="contact">
        <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold tracking-tight">
          Let&rsquo;s work together
        </h2>
        <p className="mt-6 max-w-[40ch] text-lg text-[#8F8F88]">
          Open to engineering roles and relocation.
        </p>
        <Link
          href="mailto:penieledet@icloud.com"
          className="mt-10 inline-block rounded-full bg-[#C8FF4D] px-7 py-3.5 font-medium text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8FF4D]"
        >
          Email me
        </Link>
      </Block>
    </>
  );
}
