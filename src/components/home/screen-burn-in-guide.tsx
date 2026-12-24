import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Screen Burn-In Test page (English). Headings leave out the exact main keyword and use related terms
 * from each cluster. Order follows search demand: screen burn / screen burn in / burn in test / screen burn test (~12K) →
 * image burned into screen, what is screen burn (~0.5K) → fixing burn-in (answered honestly) → phone, LCD and monitor
 * burn-in (~0.6K). OLED / AMOLED burn-in terms (~8K) belong to the OLED Burn-In Test page and are linked.
 * Facts match ScreenBurnInTest: Mode Check for burn-in / Burn-in fixer. Check: Field 50% gray (default), 20% gray, White,
 * Red, Green, Blue, Black; on-screen arrows (hidden in fullscreen) and the Field menu; Auto-cycle every 4 s; no arrow-key
 * shortcuts. Fixer: White sweep (a white bar crossing black, no flashing), Color cycle (red, green, blue, white, black, four
 * steps a second; slower with reduced motion), Color noise (random colored blocks); Run for 1–60 min (default 10); a
 * countdown shows and the fixer stops by itself; photosensitivity warning on the flashing patterns. Double-click / F.
 */
export function ScreenBurnInGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: screen burn / screen burn in / burn in test / screen burn test / check for screen burn (~12K) */}
      <Section wide id="how-heading" title="Ghost Image Check">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Keep Mode on Check for burn-in, turn the brightness up, then double-click the preview or press F for fullscreen.</li>
          <li>Start on 50% gray, the field where screen burn shows most clearly, then try 20% gray.</li>
          <li>
            Step through White, Red, Green, Blue and Black with the Field menu or the on-screen arrows, or turn on Auto-cycle to change
            the field every 4 seconds.
          </li>
          <li>Look for faint shapes that don&apos;t belong, such as a taskbar, keyboard, app icons, a clock or a channel logo.</li>
        </ol>
        <h3 className={h3}>Common Burn Spots</h3>
        <p className={p}>
          Burn-in matches whatever stays on screen the longest, so the screen burn-in test is quickest when you check those spots first:
          the taskbar or dock on a computer, the status and navigation bars on a phone, and news tickers or channel logos on a TV. A plain{' '}
          <Link href="/" className={link}>white screen</Link> is also handy for spotting dark outlines.
        </p>
      </Section>

      {/* Cluster: image burned into screen / burned into screen / what is screen burn / burnt screen (~0.5K) */}
      <Section wide id="results-heading" title="Burn-In vs Retention">
        <p className={p}>
          Screen burn is an image burned into the display after it shows the same picture for a long time. The screen burn-in test reveals
          both kinds of ghost image, and time tells them apart:
        </p>
        <Table
          caption="Burn-in vs image retention"
          head={['', 'Image retention', 'Burn-in']}
          rows={[
            ['What it is', 'A ghost image that stays for a while', 'Pixels worn unevenly, for good'],
            ['How long', 'Fades in minutes to hours', 'Does not fade'],
            ['Common on', 'LCD monitors, TVs, laptops', 'OLED and AMOLED phones, TVs and monitors'],
            ['Can the fixer help?', 'Often, yes', 'No; it can only make it less visible'],
          ]}
        />
        <p className={p}>
          Read more in the <Link href="/screen-problems/screen-burn-in" className={link}>screen burn-in</Link> and{' '}
          <Link href="/screen-problems/image-retention" className={link}>image retention</Link> guides.
        </p>
      </Section>

      {/* Cluster: burn-in fixer / fix screen burn / how to remove burn-in (answered honestly) */}
      <Section wide id="fix-heading" title="Burn-In Fixer">
        <p className={p}>
          Switch Mode to Burn-in fixer, choose a pattern, set Run for (1 to 60 minutes, 10 by default) and press Start fixer. A countdown
          shows the time left, and the fixer stops by itself when it reaches zero.
        </p>
        <h3 className={h3}>Fixer Patterns</h3>
        <ul className={ul}>
          <li><strong className="text-foreground">White sweep:</strong> a white bar crossing a black screen, with no flashing.</li>
          <li><strong className="text-foreground">Color cycle:</strong> red, green, blue, white and black, changing four times a second.</li>
          <li><strong className="text-foreground">Color noise:</strong> random colored blocks across the whole display.</li>
        </ul>
        <p className={p}>
          Color cycle and color noise flash, so pick White sweep if flashing light bothers you. If your device is set to reduce motion,
          the color cycle slows to one change a second.
        </p>
        <h3 className={h3}>Permanent Burn-In</h3>
        <p className={p}>
          Run the screen burn-in test again after each fixer session. If the shape is unchanged after several runs, it&apos;s most likely
          permanent burn-in, which software can&apos;t repair. To slow it down, lower the brightness, hide static bars and use a short
          screen timeout.
        </p>
      </Section>

      {/* Cluster: phone screen burn / screen burn in mobile / iphone burn in test / lcd burn in / monitor burn in (~0.6K) */}
      <Section wide id="devices-heading" title="Phones and Monitors">
        <ul className={ul}>
          <li>
            Phone and iPhone: phone screen burn shows up as a keyboard or status bar outline. Open the page in your browser and check the
            gray fields at full brightness.
          </li>
          <li>LCD monitors and laptops: true LCD burn-in is rare; what the screen burn-in test finds is usually image retention that the fixer can clear.</li>
          <li>
            OLED and AMOLED screens wear fastest. For those, use the <Link href="/oled-burn-in-test" className={link}>OLED burn-in test</Link>.
          </li>
        </ul>
        <p className={p}>
          Seeing spots instead of shapes? Try the <Link href="/dead-pixel-test" className={link}>dead pixel test</Link>, or the{' '}
          <Link href="/gray-screen" className={link}>grey screen</Link> for patches and uneven brightness.
        </p>
      </Section>
    </div>
  )
}
