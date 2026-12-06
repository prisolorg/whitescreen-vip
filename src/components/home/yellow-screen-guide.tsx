import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Yellow Screen page (English H1, 6.6K). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan (Keywords Everywhere, US): main keyword ~3 in body; partials bright yellow screen, yellow light screen, full yellow
 * screen; semantic yellow light (12.1K), yellow hex code (14.8K), solid yellow (1.9K), yellow image (1.6K), warm yellow light (720);
 * mentions mustard / neon / lemon yellow, gold screen, yellow color code, yellow lamp, yellow tint on screen, yellow screen monitor,
 * yellow screen of death. Background terms (yellow background, pastel yellow…) belong to /backgrounds/yellow-background.
 * Line phrases: "use your screen as a yellow light", "turn your phone into a yellow flashlight".
 * Facts: #FFFF00; Warm #FFC100 (golden), Cool (lemon), Neutral; Brightness down to 10%; Keep screen awake; double-tap for
 * fullscreen; Download PNG at 1080p, 2K, 4K, phone size or custom up to 8K.
 */
export function YellowScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: yellow light (12.1K) / warm yellow light / yellow light screen / yellow lamp */}
      <Section wide id="light-heading" title="Warm Glow Uses">
        <p className={p}>
          Yellow has no blue in it, so it is easy to use your screen as a yellow light for reading, calls and evenings. Double-tap the
          preview to open a full yellow screen and turn on Keep screen awake so the yellow light screen stays on.
        </p>
        <Table
          caption="Suggested settings for warm yellow light"
          head={['Use', 'Settings', 'Tip']}
          rows={[
            ['Reading light', 'Warm, Brightness 60–80%', 'Prop a tablet beside your book, angled away from your eyes'],
            ['Video calls', 'Neutral, Brightness 100%', 'Place the screen behind your webcam for a golden glow'],
            ['Evening or night light', 'Warm, Brightness 30–50%', 'Lower brightness keeps it soft in a dark room'],
            ['Photo and video color', 'Neutral or Warm', 'Use a second screen as a warm accent from the side'],
          ]}
        />
        <p className={p}>
          A tablet on Warm works like a small yellow lamp on a desk or nightstand, and the yellow light screen dims down to 10% when you only
          need a faint glow.
        </p>
        <h3 className={h3}>Phone Flashlight</h3>
        <p className={p}>
          Turn your phone into a yellow flashlight: open this page, turn brightness up and go fullscreen. Warm yellow light is less harsh
          than a bright white flashlight in the dark, so it&apos;s handy for checking on kids or finding your way at night. Keep screen awake stops the phone from dimming while you walk.
        </p>
      </Section>

      {/* Cluster: yellow hex code (14.8K) / yellow color code (9.9K) / solid yellow (1.9K) / shade names */}
      <Section wide id="solid-heading" title="Hex and Shades">
        <p className={p}>
          The page shows solid yellow: red and green at full strength with blue off (RGB 255, 255, 0). The yellow hex code is #FFFF00,
          which is also the standard yellow color code in web design. At Neutral and 100% brightness you get a bright yellow screen with
          nothing else on it.
        </p>
        <h3 className={h3}>Shade Picks</h3>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Bright or neon yellow:</strong> Neutral, Brightness 100%. A screen can&apos;t glow like a
            fluorescent marker, but this is as vivid as a display gets.
          </li>
          <li>
            <strong className="text-foreground">Golden yellow:</strong> choose Warm (#FFC100), the closest thing to a gold screen here.
          </li>
          <li>
            <strong className="text-foreground">Lemon yellow:</strong> choose Cool: a crisper, greener tone.
          </li>
          <li>
            <strong className="text-foreground">Mustard yellow:</strong> Warm with the Brightness slider lowered.
          </li>
        </ul>
        <p className={p}>
          For pastel and light shades, browse the <Link href="/backgrounds/yellow-background" className={link}>yellow background</Link>{' '}
          collection.
        </p>
        <h3 className={h3}>Image Export</h3>
        <p className={p}>
          Need a solid yellow image instead of a live screen? Download saves a PNG at 1080p, 2K, 4K or phone size, or any custom size up to 8K,
          in whichever shade you picked, ready to use as a wallpaper or design swatch.
        </p>
      </Section>

      {/* Scenarios: problem and fix, one per person. */}
      <Section wide id="stories-heading" title="Problem and Fix">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Night-feeding parent.</strong> Problem: the ceiling light wakes the whole house at 3 am.
            Fix: a phone on Warm at 30% brightness gives just enough glow to see the bottle.
          </li>
          <li>
            <strong className="text-foreground">Remote worker.</strong> Problem: a cold office lamp makes their face look gray on calls.
            Fix: use your screen as a yellow light, with a laptop or tablet on Neutral at 100% placed behind the webcam.
          </li>
          <li>
            <strong className="text-foreground">Food photographer.</strong> Problem: pastries look flat under daylight bulbs. Fix: a second
            screen on Warm, set to the side, adds a golden rim without buying a colored gel.
          </li>
          <li>
            <strong className="text-foreground">Science teacher.</strong> Problem: students don&apos;t believe red and green light make
            yellow. Fix: show a bright yellow screen, then zoom in with a phone camera to reveal only red and green subpixels lit.
          </li>
          <li>
            <strong className="text-foreground">Camper.</strong> Problem: a white flashlight ruins everyone&apos;s night vision in the tent.
            Fix: turn your phone into a yellow flashlight and keep the brightness low.
          </li>
        </ul>
      </Section>

      {/* Supporting: subpixel check */}
      <Section wide id="check-heading" title="Red-Green Pixels">
        <p className={p}>
          A full yellow screen lights the red and green subpixels together. A red dot means a dead green subpixel, a green dot means a dead
          red one, and a white dot means a blue subpixel is stuck on. Narrow it down with the{' '}
          <Link href="/red-screen" className={link}>red</Link>, <Link href="/green-screen" className={link}>green</Link> and{' '}
          <Link href="/blue-screen" className={link}>blue</Link> screens.
        </p>
      </Section>

      {/* Mentions: yellow tint on screen (4.4K) / yellow screen monitor (3.6K) / yellow screen of death (1.3K) */}
      <Section wide id="tint-heading" title="Tinted Monitors">
        <p className={p}>
          If a yellow screen monitor problem means your display looks yellow when it shouldn&apos;t, check night mode, blue-light filters and
          the color temperature setting first. A yellow tint on screen that stays on a plain{' '}
          <Link href="/" className={link}>white screen</Link> is covered in the{' '}
          <Link href="/screen-problems/yellow-tint-on-screen" className={link}>yellow tint guide</Link>.
        </p>
        <p className={p}>
          Searching for the yellow screen of death? That is a software error page some web servers and apps show, not a color, and this
          page can&apos;t cause or fix it.
        </p>
      </Section>
    </div>
  )
}
