import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Keyword-led sections for the Magenta Screen page (English). Grouped by intent, in order of demand:
 * magenta / megenta (~2.9K; what the color is) → magenta test print / magenta test page / print magenta test page /
 * magenta test (~0.3K) → magenta screen (~0.1K; use as light and background) → green-subpixel check.
 * No brand names. Facts match the studio tool: #FF00FF; Warm (3500 K) shows #FF008D, Cool (8000 K) #DD00FF; Brightness 10–100%
 * (50% shows #800080); Fullscreen button, double-tap, F and Esc; Keep screen awake; Download PNG at 1080p, 2K, 4K,
 * Phone 1080×2400 or a custom size up to 8K, with brightness and warmth applied.
 */
export function MagentaScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: magenta / megenta (~2.9K) */}
      <Section wide id="color-heading" title="Magenta Screen Color: Red and Blue With No Green">
        <p className={p}>
          Magenta is the color you get when red and blue light shine at full power with no green. This magenta screen shows it as
          #FF00FF (RGB 255, 0, 255), the most saturated color most displays can make. Some people spell it megenta; it is the same color.
        </p>
        <Table
          caption="Magenta screen shades you can set under the preview"
          head={['Shade', 'How to get it', 'Shows']}
          rows={[
            ['Pure magenta (default)', 'Neutral, Brightness 100%', '#FF00FF'],
            ['Hot pink-magenta', 'Warm', '#FF008D'],
            ['Violet-magenta', 'Cool', '#DD00FF'],
            ['Dark magenta', 'Brightness 50%', '#800080'],
          ]}
        />
        <p className={p}>
          Magenta is not pink or purple. The <Link href="/pink-screen" className={link}>Pink Screen</Link> (#FF69B4) adds green for a softer
          color, and the <Link href="/purple-screen" className={link}>Purple Screen</Link> (#8000FF) halves the red for a deeper violet.
        </p>
      </Section>

      {/* Cluster: magenta test print / magenta test page / print magenta test page / magenta test (~0.3K) */}
      <Section wide id="print-heading" title="Magenta Screen vs a Magenta Test Print">
        <p className={p}>
          A magenta screen is made of light, while a printer makes magenta with ink. The screen cannot check your printer&apos;s magenta ink,
          and printed magenta always looks darker than #FF00FF on a display.
        </p>
        <ul className={ul}>
          <li>
            For a printer magenta test page, use the print-quality or nozzle-check option in your printer&apos;s settings or maintenance menu.
            It prints a pattern for each ink.
          </li>
          <li>
            For a full-page magenta test print, choose Download on this page, save a 1080p or 4K PNG and print it at full size. Gaps,
            streaks or pale bands point to a clogged or low magenta cartridge.
          </li>
        </ul>
      </Section>

      {/* Cluster: magenta screen / magenta light / magenta background (~0.1K) */}
      <Section wide id="use-heading" title="Magenta Screen as Neon Light and Background">
        <p className={p}>
          Press Fullscreen, double-tap the preview or press F, and turn on Keep screen awake so the magenta screen stays on. Esc exits.
        </p>
        <Table
          caption="Ways to use a magenta screen"
          head={['Use', 'Settings', 'Tip']}
          rows={[
            ['Neon party or gaming light', 'Brightness 100%, room lights off', 'Point the screen at a wall to spread the glow'],
            ['Stream or video backdrop', 'Brightness 60–100%', 'Place the screen behind you, out of the shot'],
            ['Magenta wallpaper', 'Download PNG', '1080p, 2K, 4K, Phone (1080 × 2400) or a custom size'],
          ]}
        />
        <p className={p}>
          To move through magenta and other colors on their own, open the{' '}
          <Link href="/color-cycle" className={link}>Color Changing Screen</Link>.
        </p>
      </Section>

      {/* Cluster: stuck pixel / green subpixel check */}
      <Section wide id="check-heading" title="Magenta Screen Check for Stuck Green Pixels">
        <p className={p}>
          Magenta has no green, so a green subpixel stuck on shows as a pale or whitish dot on a full magenta screen. A green tint across
          the panel makes magenta look dull instead of bright. For every color in one place, run the{' '}
          <Link href="/screen-color-test" className={link}>Screen Color Test</Link>, or browse all{' '}
          <Link href="/color-screens" className={link}>Color Screens</Link>.
        </p>
      </Section>
    </div>
  )
}
