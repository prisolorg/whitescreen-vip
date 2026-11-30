import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Mac Update page (English). The main keyword sits in the H1 only; other headings describe
 * the task. Order follows demand (~360 searches): mac / apple update and loading screen → prank setup →
 * iPad, iPhone and other computers (~70) → uses.
 */
export function FakeMacUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: apple update screen / mac update screen / apple loading screen (~260) */}
      <Section wide id="look-heading" title="What the Screen Shows">
        <p className={p}>
          The fake Mac update copies the screen a Mac shows while it installs a new version of macOS: the logo, a thin rounded progress
          bar and a line of gray text with the time left. Nothing is downloaded or installed, and your computer stays exactly as it was.
        </p>
        <h3 className={h3}>Progress That Stalls, Then Jumps</h3>
        <p className={p}>
          A real install never moves at a steady pace, so this one doesn&apos;t either. The bar races ahead, sits still for a while, then
          jumps again. The text starts with &quot;Calculating time remaining…&quot;, switches to &quot;About 25 minutes remaining&quot;
          and ends on &quot;Less than a minute remaining&quot;.
        </p>
        <h3 className={h3}>The Restart and Apple Loading Screen</h3>
        <p className={p}>
          When the bar fills, the screen goes dark for a moment, then shows the logo on its own, just like a Mac booting back up. After
          that a fresh install begins, with a new pattern of pauses each time, so it can run for as long as you like.
        </p>
      </Section>

      {/* Cluster: fake apple update / mac update prank + setup intent */}
      <Section wide id="setup-heading" title="Setting Up the Prank on a MacBook or iMac">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open this page on the Mac you want to prank and pick Black or White to match its startup screen.</li>
          <li>Open More and set Update time. A long one, like 120 minutes, keeps the bar barely moving.</li>
          <li>Press F or click Fullscreen. The menu bar, Dock and cursor disappear.</li>
          <li>Walk away, then press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Every Setting at a Glance</h3>
        <Table
          caption="Settings on the fake Mac update screen"
          head={['Setting', 'Range', 'What it does']}
          rows={[
            ['Screen', 'Black or White', 'Most Macs show black; some show white with a dark logo'],
            ['Update time', '5–120 minutes', 'How long one full install takes'],
            ['Start at', '0–90%', 'Begin partway through, as if the update has been running a while'],
            ['Time remaining', 'On or Off', 'Hide the estimate for a bar that gives nothing away'],
            ['Restart', 'Button', 'Start a new install from your chosen point'],
          ]}
        />
        <h3 className={h3}>Making It More Believable</h3>
        <ul className={ul}>
          <li>Start at around 40% so it looks like the update began before they arrived.</li>
          <li>Stop the display from sleeping mid-joke: System Settings → Lock Screen → Turn display off when inactive → Never.</li>
          <li>Close other windows first, so nothing pops up over the screen.</li>
        </ul>
      </Section>

      {/* Cluster: ipad update screen / ios update screen / ipad updating screen (~70) */}
      <Section wide id="devices-heading" title="Using It on an iPad, iPhone or Other Computer">
        <p className={p}>
          It runs in any browser, so the same screen works as an iPad updating screen or on an iPhone in Safari. Tap Fullscreen and it
          fills the display. On a Windows laptop the fake Mac update makes a fun &quot;did you switch computers?&quot; moment.
        </p>
        <p className={p}>
          Want a screen that matches the system? Try the{' '}
          <Link href="/fake-windows-10-update" className={link}>fake Windows update screen</Link>, the{' '}
          <Link href="/fake-chrome-os-update" className={link}>fake Chrome OS update</Link> for Chromebooks or the{' '}
          <Link href="/fake-ubuntu-update" className={link}>fake Ubuntu update</Link>. For phones, the{' '}
          <Link href="/broken-screen" className={link}>broken screen prank</Link> is a quick alternative.
        </p>
      </Section>

      <Section wide id="uses-heading" title="Ways to Use It">
        <h3 className={h3}>Office and Classroom Pranks</h3>
        <p className={p}>
          Leave it on a friend&apos;s MacBook while they grab a coffee and watch them wait for an install that never finishes. Let them in
          on it within a few minutes.
        </p>
        <h3 className={h3}>Props for Videos and Tutorials</h3>
        <p className={p}>
          Need a macOS install scene in a sketch, short film or how-to video? The fake Mac update gives you one on cue, with the exact time
          remaining you want on screen.
        </p>
        <h3 className={h3}>A Quiet &quot;Busy&quot; Sign</h3>
        <p className={p}>
          Stepping away from your desk? An update in progress tells people the computer shouldn&apos;t be touched for a while.
        </p>
      </Section>

      <Section wide id="safe-heading" title="Keeping It Friendly">
        <ul className={ul}>
          <li>Skip shared work machines, where a &quot;stuck update&quot; could send someone to the IT team.</li>
          <li>Never use it to keep someone from real work, or to make them think their Mac needs a paid repair.</li>
          <li>
            This page is an independent simulation and is not affiliated with, endorsed by or sponsored by Apple. Product names belong to
            their owners.
          </li>
        </ul>
      </Section>
    </div>
  )
}
