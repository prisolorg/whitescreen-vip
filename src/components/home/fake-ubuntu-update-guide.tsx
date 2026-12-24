import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Ubuntu Update page (English). The main keyword sits in the H1 only;
 * other headings describe the task in plain words.
 */
export function FakeUbuntuUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="look-heading" title="What the Screen Looks Like">
        <p className={p}>
          The fake Ubuntu update copies the feel of a Linux boot-time update: a deep aubergine background, a lowercase &quot;ubuntu&quot;
          wordmark, a row of five pulsing orange dots and a line that reads &quot;Installing updates...&quot; with a percentage that slowly
          climbs. Nothing is really installing, and nothing on your computer changes.
        </p>
      </Section>

      <Section wide id="setup-heading" title="How to Set It Up">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>In the settings, set Update time (5 to 120 minutes to reach 100%) and Start at (the first percentage, up to 90%).</li>
          <li>Press F or click Fullscreen so the screen hides the browser.</li>
          <li>Walk away and let the percentage climb. When it reaches 100% it holds for three seconds, then starts again.</li>
          <li>Press Esc to exit and reveal the joke.</li>
        </ol>
        <h3 className={h3}>Making the Progress Look Stuck</h3>
        <p className={p}>
          Press Pause and the percentage freezes, just like an update that seems to hang. Press Resume when you want it to move again, or Restart to begin from your Start at value.
        </p>
        <h3 className={h3}>The Crash-Screen Twist</h3>
        <p className={p}>
          Click Trigger BSOD Prank to swap the update for a blue crash screen, then Restore Update to go back. Save it for the end of the
          joke, or for people who know a Linux machine shouldn&apos;t show one.
        </p>
      </Section>

      <Section wide id="uses-heading" title="Ways to Use It">
        <h3 className={h3}>Office and Classroom Pranks</h3>
        <p className={p}>
          Leave it running on a friend&apos;s laptop or a lab computer and watch them wait for an update that never ends. Keep it short and
          let them in on it quickly.
        </p>
        <h3 className={h3}>Props for Videos About Linux</h3>
        <p className={p}>
          Need an update screen in a tutorial, a sketch or a short film? This fake Ubuntu update gives you one without installing anything
          or waiting for a real upgrade.
        </p>
        <h3 className={h3}>A Quick &quot;Do Not Disturb&quot; Sign</h3>
        <p className={p}>
          Stepping away from your desk? An update in progress tells people the computer is busy and shouldn&apos;t be touched.
        </p>
      </Section>

      <Section wide id="terminal-heading" title="Want a Scrolling Terminal Instead?">
        <p className={p}>
          This screen shows the graphical boot splash, not terminal output. For lines of code that pour out as you type, open the{' '}
          <Link href="/hacker-typer" className={link}>hacker typer</Link>.
        </p>
      </Section>

      <Section wide id="more-heading" title="Other Fake Update Screens">
        <p className={p}>
          Prefer a different system? Try the <Link href="/fake-windows-update-screen" className={link}>fake Windows 10 update</Link>, the{' '}
          <Link href="/fake-mac-update" className={link}>fake Mac update</Link> or the{' '}
          <Link href="/fake-chrome-os-update" className={link}>fake Chromebook update</Link>.
        </p>
      </Section>

      <Section wide id="safe-heading" title="Keeping It Friendly">
        <ul className={ul}>
          <li>Skip shared work machines, where a &quot;stuck update&quot; could worry the IT team.</li>
          <li>Reveal the joke within a few minutes, and never use it to stop someone getting real work done.</li>
          <li>
            This page is an independent simulation and is not affiliated with, endorsed by or sponsored by Canonical. Product names belong
            to their owners.
          </li>
        </ul>
      </Section>
    </div>
  )
}
