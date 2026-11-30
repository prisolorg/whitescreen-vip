import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the OLED Gray Test page (English H1: OLED Test). The main keyword sits in the H1 only;
 * heading only; other headings describe the task. Order follows demand: oled test / test image (~3.5K) →
 * greyscale / gray test (~0.3K) → burn-in terms (~1.4K, linked to the burn-in tests) → gray screen (~0.9K, linked).
 */
export function OledGrayGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="How to Run the Near-Black Check">
        <h3 className={h3}>Set Up the Room and Brightness</h3>
        <p className={p}>
          Dim the room and set the screen to around 50% brightness. Turn off auto-brightness and any power-saving mode, then double-tap for
          fullscreen so the OLED test covers the whole panel.
        </p>
        <h3 className={h3}>Step Through the Gray Levels</h3>
        <p className={p}>
          Tap the screen or use the arrow keys to move through seven dark gray fields: 1%, 2%, 3%, 5%, 10%, 15% and 20%. Each one should look
          flat and even from edge to edge. Spend a few seconds on each, because faint patches take a moment to stand out.
        </p>
        <h3 className={h3}>Read the Near-Black Ramp</h3>
        <p className={p}>
          The last field shows 12 steps side by side, from 0% (black) up to 20% gray. Each step should be just visibly lighter than the one
          before it, with no sudden jumps, color tints or steps that merge together.
        </p>
      </Section>

      <Section wide id="results-heading" title="What to Look For">
        <Table
          caption="Common near-black OLED faults"
          head={['What you see', 'What it is', 'Common?']}
          rows={[
            ['Blotchy, cloudy patches on dark gray', 'Mura (uneven panel)', 'Some is normal at 1–5%'],
            ['Bands or color tints across the ramp', 'Near-black banding', 'Varies by panel and picture mode'],
            ['The first ramp steps all look black', 'Black crush', 'Check brightness and picture mode'],
            ['A green or magenta cast on dark gray', 'Near-black tint', 'Varies by panel'],
            ['Thin vertical or horizontal lines', 'Line mura or a driver fault', 'Worth reporting if it shows in normal content'],
          ]}
        />
        <h3 className={h3}>How Much Mura Is Normal?</h3>
        <p className={p}>
          Faint unevenness on the 1% and 2% fields is common on many OLED panels. Judge from your normal viewing distance: if you only see it
          on a test field in a dark room, it is usually within normal range. Problems you notice in real movies, games or dark websites matter
          more.
        </p>
        <h3 className={h3}>Settings That Can Look Like a Fault</h3>
        <ul className={ul}>
          <li>A low brightness or black-level setting can crush the first ramp steps into black.</li>
          <li>Vivid or dynamic picture modes can add banding and color tints to dark gray.</li>
          <li>Night or blue-light filters tint every gray level warm.</li>
        </ul>
        <p className={p}>Switch to a standard or calibrated picture mode and run the test again before deciding something is wrong.</p>
      </Section>

      <Section wide id="when-heading" title="When to Run It">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">On a new TV, monitor or phone:</strong> check within the return window, while an exchange is
            still easy.
          </li>
          <li>
            <strong className="text-foreground">Before buying used:</strong> open the OLED test on the device and step through the levels in a
            dim room.
          </li>
          <li>
            <strong className="text-foreground">After a software update:</strong> picture processing changes can affect near-black tones.
          </li>
        </ul>
      </Section>

      {/* Cluster: burn in test / oled burn in test / monitor burn in test (~1.4K, linked) */}
      <Section wide id="burn-heading" title="Near-Black Check vs Burn-In Check">
        <p className={p}>
          This OLED test checks dark tones, not burn-in. Burn-in shows up best on brighter fields such as 50% gray, red and blue:
        </p>
        <ul className={ul}>
          <li>
            For an OLED burn-in check, use the <Link href="/oled-burn-in-test" className={link}>OLED burn-in test</Link>.
          </li>
          <li>
            To check, and try to clear, image retention on any screen, use the{' '}
            <Link href="/screen-burn-in-test" className={link}>screen burn-in test</Link>.
          </li>
        </ul>
      </Section>

      {/* Cluster: grey screen / gray screen (~0.9K, linked) */}
      <Section wide id="gray-heading" title="Other Dark-Screen Tools">
        <p className={p}>
          Need one solid grey screen instead of test levels? Open the <Link href="/gray-screen" className={link}>gray screen</Link>, or the{' '}
          <Link href="/black-screen" className={link}>black screen</Link> to see true OLED black. For a full check of color, sharpness and
          gamma, run the <Link href="/monitor-test" className={link}>screen test</Link>.
        </p>
      </Section>
    </div>
  )
}
