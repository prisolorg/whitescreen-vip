import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Blue Screen page (English). The main keyword sits in the H1 only; other headings describe the task.
 * Order follows search demand and autocomplete: blue light / lighting (~3.6K) → shades: light, dark, navy (~1.6K) →
 * chroma key, photo and editing (autocomplete) → blue light glasses and subpixel test (autocomplete, supporting).
 * No brand names in the keying section.
 */
export function BlueScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: blue light / lighting / blue light screen (~3.6K) */}
      <Section wide id="light-heading" title="Turning Your Display Into a Blue Light">
        <p className={p}>
          A full blue screen turns any monitor, laptop or phone into a soft blue light. Double-tap the preview for fullscreen, turn on Keep
          screen awake so it stays on, and set the brightness you need.
        </p>
        <h3 className={h3}>Settings for Each Use</h3>
        <Table
          caption="Ways to use the blue screen as a light"
          head={['Use', 'Settings', 'Tip']}
          rows={[
            ['Background glow for streams and videos', 'Brightness 70–100%', 'Place a second screen behind you, out of shot'],
            ['Photo and video accent light', 'Brightness 100%', 'Light from the side for a cool rim on your subject'],
            ['Mood and party lighting', 'Brightness 40–70%', 'Face the screen at a wall to spread the glow'],
            ['Bright blue flash', 'Brightness 100%, fullscreen', 'Phones give the strongest light at max brightness'],
          ]}
        />
        <h3 className={h3}>Blue Light and Sleep</h3>
        <p className={p}>
          Bright blue light in the evening can make it harder to fall asleep. Save blue lighting for the daytime or creative shots, and
          switch to the <Link href="/red-screen" className={link}>red</Link> or{' '}
          <Link href="/orange-screen" className={link}>orange</Link> screen at low brightness at night.
        </p>
      </Section>

      {/* Cluster: light / dark / navy / bright blue shades (~1.6K) */}
      <Section wide id="shade-heading" title="Bright, Dark, Navy and Light Blue Shades">
        <p className={p}>
          This page shows pure blue, #0000FF (RGB 0, 0, 255). Use the Brightness slider to darken it, with warmth on Neutral.
        </p>
        <Table
          caption="Blue shades and how to get them"
          head={['Shade', 'Hex', 'How to get it']}
          rows={[
            ['Bright blue', '#0000FF', 'Brightness 100%'],
            ['Dark blue', '#0000B3', 'Brightness 70%'],
            ['Navy blue', '#000080', 'Brightness 50%'],
            ['Light blue', '#00FFFF', <Link key="c" href="/cyan-screen" className={link}>Open the cyan screen</Link>],
          ]}
        />
        <h3 className={h3}>Downloading a Blue Image</h3>
        <p className={p}>
          Need a file instead? Download saves a blue PNG at 1080p, 2K, 4K or phone size, or any custom size up to 8K. Sky, baby and pastel
          blues are in the <Link href="/backgrounds/blue-background" className={link}>blue background</Link> collection.
        </p>
      </Section>

      {/* Autocomplete: chroma key, editing, photography, photo, laptop, monitor, phone, PC (+ editing / backdrop ~80) */}
      <Section wide id="chroma-heading" title="Keying It Out Instead of Green">
        <h3 className={h3}>When Blue Beats Green</h3>
        <ul className={ul}>
          <li>Your subject wears green or holds green objects.</li>
          <li>You want less visible color spill. Blue spill is easier to hide, though blue needs more light to key cleanly.</li>
        </ul>
        <h3 className={h3}>Small Shots on a Laptop, Monitor or Phone</h3>
        <p className={p}>
          For products and close-ups, open this page on a spare display, set Brightness to about 70% and keep the subject 20–30 cm
          (8–12 in) in front of it so blue light doesn&apos;t wash over the edges.
        </p>
        <h3 className={h3}>Keying in Your Editor</h3>
        <p className={p}>
          Download a blue PNG and key it with the same chroma key effect you&apos;d use for green, found in streaming software, phone video
          editors and desktop editing apps. See <Link href="/glossary/chroma-key" className={link}>chroma key</Link> for how keying works.
        </p>
      </Section>

      {/* Autocomplete: blue light test (+ blue light test online 30) and subpixel check (supporting) */}
      <Section wide id="test-heading" title="Checking Blue Light Glasses and Subpixels">
        <h3 className={h3}>A Quick Glasses Check</h3>
        <p className={p}>
          Look at this page at full brightness with and without your glasses. Strongly tinted lenses make the blue look noticeably
          darker; clear lenses that block little blue make almost no difference. Try the same with a{' '}
          <Link href="/" className={link}>pure white display</Link> to see how much the lenses tint everything. It&apos;s a quick visual
          check, not a lab measurement.
        </p>
        <h3 className={h3}>Dead and Stuck Subpixels</h3>
        <p className={p}>
          Pure blue lights only the blue subpixels. A black dot is a dead blue subpixel, while a magenta or cyan dot means a red or green
          subpixel is stuck on. For a full check, run the <Link href="/dead-pixel-test" className={link}>dead pixel test</Link>.
        </p>
      </Section>
    </div>
  )
}
