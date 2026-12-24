import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Dead Pixel Test page (English). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan: main keyword in the glance answer and the OLED FAQ; partials dead pixel checker / dead pixel fixer /
 * pixel test ×2; semantic stuck pixel / hot pixel / lcd test ×2; line phrases "check a new monitor for dead pixels" and
 * "test before the return window closes" ×2. Singular "dead pixel" is capped near 1% (H1 counts twice), so the body
 * prefers dead pixels, faulty pixel and black dot.
 * Facts match the tool (PatternCycler): 9 colors (black, white, red, green, blue, cyan, magenta, yellow, gray);
 * click / tap or arrow keys to step; color tiles in the settings card; Start test opens fullscreen; Auto-cycle (Space) with an Interval of 1–10 s, default 3 s.
 */
const check = 'mt-2 space-y-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px]'

function Checkup({ who, steps }: { who: string; steps: string[] }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <strong className="text-foreground">{who}</strong>
      <ul className={check}>
        {steps.map((s) => (
          <li key={s}>
            <span aria-hidden="true" className="mr-1.5 text-foreground/60">✓</span>
            {s}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function DeadPixelGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Quick Scan">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Wipe the screen so dust isn&apos;t mistaken for a faulty pixel.</li>
          <li>Press Start test, double-tap or press F to go fullscreen, so every pixel is included.</li>
          <li>Step through the 9 colors: black, white, red, green, blue, cyan, magenta, yellow and gray.</li>
          <li>Scan each color slowly from edge to edge, corners included.</li>
        </ol>
        <p className={p}>
          The whole check takes about a minute and works as a quick pixel test or LCD test on any monitor, laptop, phone, tablet or TV with a
          browser. Nothing is installed, so it doubles as a free dead pixel checker you can open on a shop display or a seller&apos;s laptop.
          It is the simplest way to check a new monitor for dead pixels the day it arrives.
        </p>
        <h3 className={h3}>Keys and Taps</h3>
        <Table
          caption="Controls and shortcuts"
          head={['To do this', 'Use']}
          rows={[
            ['Next or previous color', 'Click or tap the screen, the arrow keys, or the arrow buttons'],
            ['Jump to one color', 'The color tiles in the settings'],
            ['Change color automatically', 'Auto-cycle, or press Space'],
            ['Set how fast it changes', 'Interval, from 1 to 10 seconds (default 3)'],
            ['Exit fullscreen', 'Esc'],
          ]}
        />
      </Section>

      <Section wide id="types-heading" title="Fault Types">
        <p className={p}>
          What does a dead pixel look like? A tiny black dot that never lights, because it gets no power. Stuck and hot pixels are the
          opposite: they light when they shouldn&apos;t. This page works as a stuck pixel test and a bad pixel test at the same time, since
          each fault shows best on a different color.
        </p>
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
        <h3 className={h3}>Color Matching</h3>
        <ul className={ul}>
          <li>White and gray make dead pixels stand out as dark dots.</li>
          <li>Black shows each stuck pixel and hot pixel as a bright dot.</li>
          <li>Red, green and blue light one subpixel each, so a dark dot there points to a single dead subpixel.</li>
        </ul>
        <p className={p}>
          Stuck pixel vs dead pixel in one line: a stuck one shows a color, a dead one shows nothing. To stare at one color for longer,
          open the <Link href="/black-screen" className={link}>black screen</Link> or the <Link href="/" className={link}>white screen</Link>.
          The <Link href="/screen-problems/stuck-pixel" className={link}>stuck pixel</Link> and{' '}
          <Link href="/screen-problems/hot-pixel" className={link}>hot pixel</Link> guides go deeper.
        </p>
        <h3 className={h3}>False Alarms</h3>
        <p className={p}>
          A speck that moves or disappears when you wipe is dirt. A soft, blurry spot larger than a pixel is usually pressure damage or a
          backlight issue rather than a single faulty pixel, and a thin line across the whole panel points to a loose cable or a damaged
          display driver.
        </p>
      </Section>

      <Section wide id="devices-heading" title="Device Tips">
        <ul className={ul}>
          <li>Phone and iPhone: turn brightness up, tap the fullscreen icon and tap through the colors.</li>
          <li>
            Laptop and monitor: set the display to its native resolution so one pixel shows as one pixel. A monitor pixel test at a scaled
            resolution can blur a single dot across its neighbors.
          </li>
          <li>TV: open the page in the TV&apos;s browser, or cast a laptop tab, and look from close up.</li>
        </ul>
        <p className={p}>
          Dead pixels on monitor panels are easiest to see from about 30 cm away with the room lights dimmed. For a laptop, tilt the lid
          straight toward you, since viewing angles can hide a dim dot. A screen pixel test on a TV takes longer because the panel is large,
          so let Auto-cycle run while you walk along it. Run a fresh check and test before the return window closes, usually 14 to 30 days
          after delivery. Using two displays? Drag the window across and check for dead pixels on each one, because the dead pixel
          checker only tests the screen it is shown on.
        </p>
      </Section>

      <Section wide id="scenarios-heading" title="Real Checkups">
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Checkup
            who="Gamer unboxing a high-refresh monitor"
            steps={[
              'Sets native resolution and opens the page in fullscreen',
              'Checks black for a stuck pixel, then white for black dots',
              'Repeats a week later to test before the return window closes',
            ]}
          />
          <Checkup
            who="Student buying a used laptop"
            steps={[
              'Asks the seller to open the page at full brightness',
              'Looks for a dead pixel on laptop corners and the center',
              'Uses any dots found to agree a lower price',
            ]}
          />
          <Checkup
            who="Photo editor setting up a workstation"
            steps={[
              'Starts on gray to spot dark dots near the middle',
              'Steps through red, green and blue to find a dead subpixel',
              'Notes each position before a long editing session',
            ]}
          />
          <Checkup
            who="IT technician with a batch of office screens"
            steps={[
              'Turns on Auto-cycle with a 1-second interval',
              'Uses the page to check a new monitor for dead pixels at every desk',
              'Logs any hot pixel or black dot against the asset tag',
            ]}
          />
          <Checkup
            who="Parent checking a phone after a drop"
            steps={[
              'Turns brightness up and taps through all 9 colors',
              'Looks for a dead pixel on phone edges where it hit the floor',
              'Checks for spreading dark patches that point to a cracked panel',
            ]}
          />
        </div>
      </Section>

      <Section wide id="fix-heading" title="Repair Options">
        <p className={p}>
          How to fix dead pixels depends on what you found. A black dot almost never comes back, because that pixel isn&apos;t getting
          power, so no dead pixel fixer app or video can revive it. Stuck pixels are a different story: the pixel works, it is just held on
          one color.
        </p>
        <h3 className={h3}>Flash Therapy</h3>
        <p className={p}>
          Rapidly flashing colors over a stuck pixel for 10 to 20 minutes can sometimes free it. The{' '}
          <Link href="/screen-burn-in-test" className={link}>screen burn-in test</Link> has a color-cycle mode that works as a stuck pixel
          fixer for this. Most tools sold as a dead pixel fixer do the same thing, so they only help with stuck ones. Skip it if flashing
          light bothers you, and run the colors again afterwards to see if the dot has gone.
        </p>
        <h3 className={h3}>Warranty Rules</h3>
        <p className={p}>
          Many makers only replace a screen once it has a set number of faulty pixels, or one in the center. Take a photo of each dot on
          the color where it shows best, and check the policy for your model. For a wider LCD test of colors and uniformity, run the{' '}
          <Link href="/monitor-test" className={link}>screen test</Link>.
        </p>
      </Section>
    </div>
  )
}
