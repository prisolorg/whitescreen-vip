import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Red Screen page (English). The main keyword sits in the H1 only;
 * other headings describe the task. Order follows search demand and autocomplete: red light for night and sleep
 * (~640) → photos, reels and pics → shades: dark, bright, light (~770) → red subpixel test (~200, supporting).
 */
export function RedScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: red light / bright red light / red light screen (~640) + autocomplete light, sleep, night */}
      <Section wide id="night-heading" title="A Dim Red Light for Night and Sleep">
        <p className={p}>
          Dim red light is the easiest light on your night vision. The eye&apos;s low-light cells barely react to deep red, which is why
          astronomers and pilots use it. Turn the Brightness slider down, double-tap for fullscreen and turn on Keep screen awake so the red
          screen stays on.
        </p>
        <h3 className={h3}>Suggested Brightness for Each Use</h3>
        <Table
          caption="Suggested settings for using the red screen at night"
          head={['Use', 'Brightness', 'Tip']}
          rows={[
            ['Night light', '20–40%', 'Face the screen at a wall for a soft glow'],
            ['Reading notes in the dark', '30–50%', 'Hold the phone close and keep it below eye level'],
            ['Stargazing', 'As low as it goes (10%)', 'Keeps your eyes adjusted to the dark sky'],
            ['Bright red light', '100%', 'For signals, effects and photos, not for winding down'],
          ]}
        />
        <h3 className={h3}>Is Red Light Better Before Bed?</h3>
        <p className={p}>
          A dim red light is gentler before bed than a bright <Link href="/" className={link}>white screen</Link> or a blue one, because it
          gives off very little blue light. It&apos;s still a light, so keep it low and turn it off once you&apos;re ready to sleep.
        </p>
        <h3 className={h3}>Not a Light Therapy Device</h3>
        <p className={p}>
          A phone or monitor can&apos;t replace red light therapy panels. Those use specific wavelengths, including near-infrared, at much
          higher power than any display can produce.
        </p>
      </Section>

      {/* Autocomplete: photos, reels, pics, phone, laptop */}
      <Section wide id="photo-heading" title="Moody Red Lighting for Photos and Reels">
        <p className={p}>
          A red screen gives selfies and reels a dramatic red glow with nothing more than a spare phone, tablet or laptop.
        </p>
        <h3 className={h3}>Setting Up the Shot</h3>
        <ul className={ul}>
          <li>Turn off the room lights so the red light is the only light on your face.</li>
          <li>Open this page on a second device, set Brightness to 100% and go fullscreen.</li>
          <li>Hold the screen 20–40 cm (8–16 in) from your face, slightly to the side, for shadows and depth.</li>
          <li>Lower the brightness or move the screen back if your skin looks blown out.</li>
        </ul>
        <p className={p}>The bigger the screen, the softer the light.</p>
        <h3 className={h3}>Party, Gaming and Mood Lighting</h3>
        <p className={p}>
          Put a full red screen on a TV or spare monitor to wash a room in red for a party, a horror-movie night or a gaming setup. Turn on
          Keep screen awake so it doesn&apos;t switch off halfway through.
        </p>
      </Section>

      {/* Cluster: dark / bright / light / neon / blood red (~770) + all / full / blank (~130) */}
      <Section wide id="shade-heading" title="Bright, Dark and Light Shades of Red">
        <p className={p}>
          This page shows pure red, #FF0000 (RGB 255, 0, 0): a blank red screen with nothing else on it. Use the Brightness slider to darken
          it, with warmth on Neutral.
        </p>
        <Table
          caption="Red shades and how to get them"
          head={['Shade', 'Hex', 'How to get it']}
          rows={[
            ['Bright red', '#FF0000', 'Brightness 100%'],
            ['Dark red', '#B30000', 'Brightness 70%'],
            ['Deep red / maroon', '#800000', 'Brightness 50%'],
            ['Light red / pink', '#FF69B4', <Link key="p" href="/pink-screen" className={link}>Open the pink screen</Link>],
          ]}
        />
        <h3 className={h3}>Downloading a Red Image</h3>
        <p className={p}>
          Need a file instead? Download saves a red PNG at 1080p, 2K, 4K or phone size, or any custom size up to 8K, for wallpapers, slides
          and video edits. More shades are in the <Link href="/backgrounds/red-background" className={link}>red background</Link>{' '}
          collection.
        </p>
      </Section>

      {/* Cluster: red testing / monitor red (~200) — supporting */}
      <Section wide id="test-heading" title="Checking Red Subpixels and Color Accuracy">
        <p className={p}>
          Pure red lights only the red subpixels, so a red screen makes some pixel faults easy to spot. A dark dot is a dead red subpixel,
          while a yellow or magenta dot means a green or blue subpixel is stuck on. Follow up with the{' '}
          <Link href="/dead-pixel-test" className={link}>dead pixel test</Link>.
        </p>
        <h3 className={h3}>Why Red Can Look Orange or Pink</h3>
        <p className={p}>
          Warm night filters, vivid picture modes and cheaper panels can push red toward orange or pink. Turn off the filter, switch to a
          standard or sRGB mode, and compare with another device or run the{' '}
          <Link href="/screen-color-test" className={link}>screen color test</Link>.
        </p>
      </Section>
    </div>
  )
}
