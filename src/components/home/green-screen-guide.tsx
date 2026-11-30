import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Green Screen page (English). The main keyword sits in the H1 only;
 * other headings describe the task. Order follows search demand and autocomplete: green screen color (~1.4K) →
 * computer / laptop / phone as a backdrop (~520) → video, YouTube and editing (~550) → subpixel check (supporting).
 */
export function GreenScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: green screen color / what color is a green screen (~1.4K) + light / bright / dark shades (~390) */}
      <Section wide id="color-heading" title="Which Shade of Green Works Best?">
        <p className={p}>
          This page shows pure green, #00FF00 (RGB 0, 255, 0). Use the Brightness slider to get the shade you need, and keep the warmth on
          Neutral so the green stays clean.
        </p>
        <Table
          caption="Green screen colors and how to get them on this page"
          head={['Shade', 'Hex', 'How to get it', 'Best for']}
          rows={[
            ['Bright green', '#00FF00', 'Brightness 100%', 'Pixel tests, the most vivid backdrop'],
            ['Chroma key green', '#00B300 (close to the #00B140 standard)', 'Brightness 70%', 'Keying video with less color spill'],
            ['Dark green', '#008000', 'Brightness 50%', 'A softer backdrop in dim rooms'],
          ]}
        />
        <h3 className={h3}>Why Brighter Isn&apos;t Always Better</h3>
        <p className={p}>
          Keying software removes any even, saturated green, but a very bright screen throws green light onto whatever sits in front of it.
          That &quot;spill&quot; leaves a green fringe after keying. Around 70% brightness keys cleanly with much less of it.
        </p>
        <p className={p}>
          Looking for light green or pastel shades? Browse the <Link href="/backgrounds/green-background" className={link}>green background</Link>{' '}
          collection.
        </p>
      </Section>

      {/* Cluster: computer / monitor / laptop (~520) + autocomplete laptop, phone */}
      <Section wide id="computer-heading" title="Using a Monitor, Laptop or Phone as a Backdrop">
        <p className={p}>
          A green computer screen makes a quick backdrop for small shots: products, hands, toys and close-ups.
        </p>
        <h3 className={h3}>Setup Steps</h3>
        <ul className={ul}>
          <li>Open this page on a monitor, laptop, tablet or phone and double-tap for fullscreen.</li>
          <li>Turn on Keep screen awake so the green doesn&apos;t switch off mid-take.</li>
          <li>Set Brightness to about 70% for an even green without hotspots.</li>
          <li>Keep your subject 20–30 cm (8–12 in) in front of the screen so green light doesn&apos;t spill onto it.</li>
          <li>Film straight on. Viewing angles can make a screen look darker at the edges.</li>
        </ul>
        <h3 className={h3}>When You Need Something Bigger</h3>
        <p className={p}>
          A display is too small to sit behind a person. For full-body or face-cam shots, hang green fabric behind you, or add a green
          background in your editor instead.
        </p>
      </Section>

      {/* Cluster: website / online / virtual / digital (~550) + autocomplete youtube, video, editing, background */}
      <Section wide id="video-heading" title="Keying It Out in Video and Streaming Apps">
        <h3 className={h3}>Downloading a Green Image for Your Edit</h3>
        <p className={p}>
          Need a green screen for your timeline rather than on a display? Use Download under the preview to save a green PNG at 1080p, 4K, a
          phone size or any custom size, then drop it into your project.
        </p>
        <h3 className={h3}>Where to Find the Keying Tool</h3>
        <Table
          caption="Where to key out green in common kinds of software"
          head={['Kind of app', 'Look for']}
          rows={[
            ['Streaming and recording software', 'A Chroma Key filter on the camera source'],
            ['Phone video editors', 'Remove background → Chroma key'],
            ['Desktop video editors', 'A keyer or chroma key effect'],
            ['Video-call apps', 'Virtual background with a green screen option'],
          ]}
        />
        <h3 className={h3}>Virtual Backgrounds on Video Calls</h3>
        <p className={p}>
          Most video-call apps can blur or replace your background without any green, but real green fabric behind you gives cleaner edges
          around hair and hands. For chroma-ready images to key in, see the{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>green screen background</Link> set.{' '}
          <Link href="/glossary/chroma-key" className={link}>Chroma key</Link> explains how keying works.
        </p>
      </Section>

      {/* Supporting: subpixel and uniformity check */}
      <Section wide id="check-heading" title="Checking Subpixels and Uniformity">
        <p className={p}>
          Green carries most of the brightness we see, so darker corners or cloudy patches stand out on a green screen. A dark dot is a dead
          green subpixel, while a yellow or cyan dot means a red or blue subpixel is stuck on. Run the{' '}
          <Link href="/gray-screen" className={link}>grey screen</Link> or read the{' '}
          <Link href="/screen-problems/stuck-pixel" className={link}>stuck pixel guide</Link> for next steps. A black dot that shows on the{' '}
          <Link href="/" className={link}>white screen</Link> as well is a fully dead pixel.
        </p>
      </Section>
    </div>
  )
}
