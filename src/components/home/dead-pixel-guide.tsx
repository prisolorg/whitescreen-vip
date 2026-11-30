import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Dead Pixel Test page (English). The main keyword sits in the H1 only; other headings describe the task.
 * Order follows search demand: dead pixel test / check / pixel test / lcd test (~150K) → what a dead pixel looks like,
 * stuck pixels (~6K) → phone, laptop, monitor and TV (~5K) → fixing dead pixels (~4K, answered honestly).
 * Facts match the tool (PatternCycler): 9 colors (black, white, red, green, blue, cyan, magenta, yellow, gray);
 * click / tap or arrow keys to step; swatch buttons; Auto-cycle (Space) with an Interval of 1–10 s, default 3 s.
 */
export function DeadPixelGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: dead pixel test / dead pixel check / pixel test / lcd test / dead pixel checker (~150K) */}
      <Section wide id="how-heading" title="How to Check Your Screen, Step by Step">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Wipe the screen so dust isn&apos;t mistaken for a faulty pixel.</li>
          <li>Go fullscreen with a double-tap or the F key, so every pixel is included.</li>
          <li>Step through the 9 colors: black, white, red, green, blue, cyan, magenta, yellow and gray.</li>
          <li>Scan each color slowly from edge to edge, corners included.</li>
        </ol>
        <p className={p}>
          The whole dead pixel test takes about a minute and works as a pixel or LCD test on any monitor, laptop, phone, tablet or TV with a
          browser. Nothing is installed.
        </p>
        <h3 className={h3}>Controls and Shortcuts</h3>
        <Table
          caption="Dead pixel test controls"
          head={['To do this', 'Use']}
          rows={[
            ['Next or previous color', 'Click or tap the screen, the arrow keys, or the arrow buttons'],
            ['Jump to one color', 'The color buttons under the preview'],
            ['Change color automatically', 'Auto-cycle, or press Space'],
            ['Set how fast it changes', 'Interval, from 1 to 10 seconds (default 3)'],
            ['Exit fullscreen', 'Esc'],
          ]}
        />
      </Section>

      {/* Cluster: what is a dead pixel / what does a dead pixel look like / stuck pixel / white pixel (~6K) */}
      <Section wide id="types-heading" title="Reading the Results: Dead, Stuck or Hot?">
        <p className={p}>A dead pixel gets no power and never lights. Stuck and hot pixels light when they shouldn&apos;t:</p>
        <Table
          caption="What a pixel fault looks like"
          head={['What you see', 'Most visible on', 'What it is']}
          rows={[
            ['A black dot that never lights', 'White and bright colors', 'Dead pixel'],
            ['A dot stuck on red, green or blue', 'Black and other colors', 'Stuck pixel'],
            ['A dot that is always white', 'Black', 'Hot pixel'],
            ['Specks that move when you wipe', 'Any color', 'Dust, not a pixel'],
          ]}
        />
        <h3 className={h3}>Which Color Shows Which Fault</h3>
        <ul className={ul}>
          <li>White and gray make dead pixels stand out as dark dots.</li>
          <li>Black shows stuck and hot pixels as bright dots.</li>
          <li>Red, green and blue light one subpixel each, so a dark dot there points to a single dead subpixel.</li>
        </ul>
        <p className={p}>
          To stare at one color for longer, open the <Link href="/black-screen" className={link}>black screen</Link> or the{' '}
          <Link href="/" className={link}>white screen</Link>. The <Link href="/screen-problems/stuck-pixel" className={link}>stuck pixel</Link>{' '}
          and <Link href="/screen-problems/hot-pixel" className={link}>hot pixel</Link> guides go deeper.
        </p>
        <h3 className={h3}>Dust, Smudges and Other False Alarms</h3>
        <p className={p}>
          Spotted something during the dead pixel test? A speck that moves or disappears when you wipe is dirt. A soft, blurry spot larger than a pixel is usually pressure damage or a
          backlight issue rather than a single faulty pixel.
        </p>
      </Section>

      {/* Cluster: dead pixels on phone / dead pixel on monitor / laptop / iphone / tv (~5K) */}
      <Section wide id="devices-heading" title="Checking a Phone, Laptop, Monitor or TV">
        <ul className={ul}>
          <li>Phone and iPhone: turn brightness up, tap the fullscreen icon and tap through the colors.</li>
          <li>Laptop and monitor: set the display to its native resolution so one pixel shows as one pixel.</li>
          <li>TV: open the page in the TV&apos;s browser, or cast a laptop tab, and look from close up.</li>
        </ul>
        <h3 className={h3}>Before Buying Used or Keeping Something New</h3>
        <p className={p}>
          Run the dead pixel test on a new screen straight away, while you can still return it, and on any used monitor, laptop or phone
          before you pay.
        </p>
      </Section>

      {/* Cluster: dead pixel fix / how to fix dead pixels / dead pixel fixer / repair (~4K) */}
      <Section wide id="fix-heading" title="Can a Bad Pixel Be Fixed?">
        <p className={p}>
          If the dead pixel test found a black dot, it almost never comes back, because that pixel isn&apos;t getting power. Stuck pixels are a different story.
        </p>
        <h3 className={h3}>Waking Up a Stuck Pixel</h3>
        <p className={p}>
          Rapidly flashing colors over a stuck pixel for 10 to 20 minutes can sometimes free it. The{' '}
          <Link href="/screen-burn-in-test" className={link}>screen burn-in test</Link> has a color-cycle fixer you can use for this. Skip it
          if flashing light bothers you.
        </p>
        <h3 className={h3}>Warranty and Pixel Policies</h3>
        <p className={p}>
          Many makers only replace a screen once it has a set number of faulty pixels, or one in the center. Check the policy for your
          model, and for a wider check of colors and uniformity, run the <Link href="/monitor-test" className={link}>screen test</Link>.
        </p>
      </Section>
    </div>
  )
}
