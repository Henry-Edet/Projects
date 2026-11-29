# What changed, and why

Everything in the brief was implemented. A few calls I made where the brief
left room, or where a piece of the old site directly contradicted its
"content first, motion last" principle:

- **Removed the floating-shapes canvas background** (`AnimatedBackground.tsx`,
  no longer imported in `layout.tsx`). Two dozen bouncing colored polygons
  behind every page was the single biggest source of the "childish" feel —
  it's the opposite of the quiet, disciplined motion the brief asks for. The
  file is still in the repo if you want it back for something, but nothing
  references it.
- **Locked the site to one dark theme** and removed the light/dark toggle.
  The brief says "near-black *or* off-white base + one accent" — running
  both, with a switch, is the generic-SaaS default the brief is steering
  away from. Palette: `#0A0A0A` background, `#FAF9F5` ink, `#C8FF4D` (lime)
  accent, `#8F8F88` muted gray.
- **Kept Space Grotesk** as the display face rather than swapping to
  Inter Tight/Satoshi — it was already wired up, reads technical without
  being a generic SaaS sans, and swapping it wasn't asked for. Paired it
  with Inter for body copy.
- **Deleted `first-post.mdx`** (the test post) as instructed. Left the Golang
  post in place but rewrote it to drop the "Stay Tuned!!" placeholder tone.
- **Removed unused dependencies** (`react-icons`, `react-video`,
  `@heroicons/react`) since nothing in the rebuilt components imports them.
- **Books page**: went with the recommended path — deleted it, dropped it
  from the nav, and folded "Outside of engineering, I write fiction." into
  the About page footer.
- **Blog stayed in the primary nav** as "Writing" rather than being pulled
  out — you have two real posts now, which felt like enough to keep it
  visible. Easy to remove later if you'd rather wait for more.

## Before you run it

- `app/public/images/hendry.png` and `public/files/Henry_Edet_CV.pdf` aren't
  included here — drop your real assets back into those paths.
- `npm install` will need to re-resolve `package-lock.json`; I didn't hand-edit
  the lockfile, just `package.json`.
- The `/blog/cco/*.jpg` images referenced in the CCO post aren't included —
  same deal, drop your originals into `public/blog/cco/`.
