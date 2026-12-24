import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the OLED Burn-In Test page (English). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan: main keyword in the glance answer and one FAQ; partials oled burn in / burn in test / burn in checker ×2;
 * semantic oled pixel refresh / oled image retention / ghost image ×2; line phrases "check a used OLED before buying" and
 * "spot faded logos on solid colors" ×2. "burn in" is capped near 1% (H1 counts twice), so the body says pixel wear,
 * worn pixels and the shapes instead. Facts match the tool: Mid gray, Dark gray, Red, Green, Blue, White; click or arrow
 * keys to switch; Auto-cycle in the settings card, 2–30 seconds (5 by default).
 */
export function OledBurnInGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="what-heading" title="Pixel Wear Basics">
        <p className={p}>
          Each OLED pixel makes its own light and dims a little with every hour it is lit. Anything that stays in one place for hundreds of
          hours, such as a status bar or a channel logo, wears its pixels faster than the rest of the panel. That uneven wear is what people
          mean by OLED burn in: on a solid color the worn area shows as a faint, slightly darker or tinted shape, often called a ghost image.
        </p>
        <p className={p}>
          Flat, even colors leave those shapes nowhere to hide, which is why this page fills the whole display with one color at a time. It
          works as a quick burn in checker on phones, tablets, laptops, monitors and TVs, including AMOLED screens, with nothing to install.
        </p>
        <h3 className={h3}>Common Hotspots</h3>
        <Table
          caption="Where pixel wear usually shows up"
          head={['Device', 'Typical worn shape']}
          rows={[
            ['Phones', 'Status bar, navigation bar, keyboard, always-on clock'],
            ['TVs', 'Channel logos, news tickers, score bars'],
            ['Monitors and laptops', 'Taskbar, dock, app toolbars, desktop icons'],
            ['Gaming', 'Health bars, minimaps, HUD elements'],
          ]}
        />
        <p className={p}>
          A typical oled burn in example is a faint keyboard outline on a phone or a sports channel logo in the corner of a TV. Color patches
          spread across the panel are a different fault: for near-black banding, tint and mura, use the{' '}
          <Link href="/oled-gray-test" className={link}>OLED grey uniformity test</Link>.
        </p>
      </Section>

      <Section wide id="how-heading" title="Color Sequence">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Set the screen to full brightness and turn off night mode, blue-light filters and auto-brightness.</li>
          <li>Press Start test to open the colors in fullscreen.</li>
          <li>Start on Mid gray, the clearest color for a burn in test, then try Dark gray.</li>
          <li>Click the screen or use the arrow keys to switch to Red, Green, Blue and White. Different subpixels wear at different rates, so a shape can show on one color only.</li>
          <li>For a hands-free check, turn on Auto-cycle in the settings and set the interval from 2 to 30 seconds (5 by default).</li>
        </ol>
        <h3 className={h3}>Color Clues</h3>
        <Table
          caption="Which color shows what"
          head={['Color', 'What to look for']}
          rows={[
            ['Mid gray (#808080)', 'Most wear: darker outlines of bars, logos and icons'],
            ['Dark gray (#333333)', 'Faint shapes and patches that bright colors wash out'],
            ['Red, green, blue', 'Wear in one subpixel color, shown as a tinted shape'],
            ['White', 'Yellowish or pinkish areas where blue pixels have worn'],
          ]}
        />
        <p className={p}>
          Look from a normal viewing distance in a dim room, and move your head slightly: worn areas stay put while reflections move. The
          easiest way to spot faded logos on solid colors is to stare at the corners and edges first, where bars and badges usually sit.
          Take a photo of anything you find, since a warranty claim is easier with proof.
        </p>
        <p className={p}>
          Shopping second-hand? Ask the seller to open this page on the device itself, so you can check a used OLED before buying without
          plugging anything in. Ten seconds on each color is enough, as long as brightness is at maximum, because a dim screen hides faint
          wear. If you notice a ghost image on screen while the seller is scrolling, pause on Mid gray and look again: a shape that stays in
          the same place on every color is wear, not a reflection.
        </p>
      </Section>

      <Section wide id="scenarios-heading" title="Field Reports">
        <ul className="mt-3 space-y-4">
          <li className="rounded-lg border border-border p-4">
            <strong className="text-foreground">Used-phone buyer at a meetup</strong>
            <p className={p}>
              <em>Situation:</em> about to pay cash for a second-hand phone. <em>Setup:</em> full brightness, Mid gray, then White.{' '}
              <em>Found:</em> a faint keyboard outline on gray. A one-minute phone burn in test like this is the simplest way to check a used
              OLED before buying, and the seller agreed to a lower price.
            </p>
          </li>
          <li className="rounded-lg border border-border p-4">
            <strong className="text-foreground">Gamer with an OLED monitor</strong>
            <p className={p}>
              <em>Situation:</em> months of the same strategy game every evening. <em>Setup:</em> Dark gray, then Red, Auto-cycle at 5
              seconds. <em>Found:</em> a soft minimap square in the corner. They ran the monitor&apos;s OLED pixel refresh overnight and the
              square became much harder to see.
            </p>
          </li>
          <li className="rounded-lg border border-border p-4">
            <strong className="text-foreground">TV owner who watches news daily</strong>
            <p className={p}>
              <em>Situation:</em> a news channel on for hours each day. <em>Setup:</em> White, then Mid gray from the sofa.{' '}
              <em>Found:</em> a ghost image of the scrolling ticker along the bottom. They turned on logo dimming and now switch channels more
              often.
            </p>
          </li>
          <li className="rounded-lg border border-border p-4">
            <strong className="text-foreground">Repair technician</strong>
            <p className={p}>
              <em>Situation:</em> fitting a replacement AMOLED panel before handing a phone back. <em>Setup:</em> Auto-cycle at 3 seconds
              through every color. <em>Found:</em> a clean panel, with a photo of each color saved to the job record in case the customer
              returns.
            </p>
          </li>
          <li className="rounded-lg border border-border p-4">
            <strong className="text-foreground">Designer on an OLED laptop</strong>
            <p className={p}>
              <em>Situation:</em> a fixed taskbar and toolbars for two years. <em>Setup:</em> Mid gray and Blue. <em>Found:</em> a faint
              strip where the taskbar sits; learning to spot faded logos on solid colors early meant they set the taskbar to auto-hide before
              the wear got worse.
            </p>
          </li>
        </ul>
      </Section>

      <Section wide id="lcd-heading" title="Wear vs Retention">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">OLED and AMOLED:</strong> the pixels themselves wear, so the shapes are permanent once they set.
          </li>
          <li>
            <strong className="text-foreground">Short-term OLED image retention:</strong> a shape left by one long static scene that fades
            after a few minutes of varied content.
          </li>
          <li>
            <strong className="text-foreground">LCD, LED and QLED:</strong> a backlight makes the light, so true pixel wear is rare. A ghost
            image on these screens is usually retention, which fades.
          </li>
        </ul>
        <p className={p}>
          This page is built for OLED panels. For LCD monitors and laptops, use the{' '}
          <Link href="/screen-burn-in-test" className={link}>screen burn in test</Link>, which also has a fixer that can clear temporary
          retention.
        </p>
        <p className={p}>
          How fast wear builds depends on brightness, content and hours. A phone kept at full brightness with an always-on display ages its
          status bar area much faster than one on auto-brightness with a dark theme. Newer panels shift pixels slightly and run refresh
          cycles on their own while in standby, which slows the process but does not stop it.
        </p>
      </Section>

      <Section wide id="fix-heading" title="Next Steps">
        <p className={p}>
          First, play varied content for an hour and run the colors again. If the shape fades, it was OLED image retention. If it stays, it
          is OLED burn in, and no website, video or pixel refresher app can reverse worn pixels. A second burn in checker pass a week later
          shows whether the shape is growing.
        </p>
        <h3 className={h3}>Slowing the Wear</h3>
        <ul className={ul}>
          <li>Run your TV or monitor&apos;s OLED pixel refresh (sometimes called panel care or pixel cleaning) from its settings.</li>
          <li>Lower the brightness, use dark mode and set a short screen timeout.</li>
          <li>Hide static bars, move desktop icons and turn on logo dimming if your TV has it.</li>
          <li>Check the warranty: some brands cover pixel wear on OLED for a few years.</li>
        </ul>
        <h3 className={h3}>Other Faults</h3>
        <p className={p}>
          Seeing tiny dots instead? Try the <Link href="/dead-pixel-test" className={link}>dead pixel test</Link>. Blur behind moving
          objects is a different issue; use the <Link href="/monitor-ghosting-test" className={link}>monitor ghosting test</Link>.
        </p>
      </Section>
    </div>
  )
}
