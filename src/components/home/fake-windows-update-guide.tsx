import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for /fake-windows-10-update (English H1: Fake Windows Update Screen, 2.4K). Headings are 2–3 words on related terms,
 * without the H1. Keyword plan (Keywords Everywhere, US): main keyword ~3 in body; partials fake windows update (880), fake update
 * (1.3K), fake update screen (720), windows update screen (880); semantic fake BSOD (1.6K), computer prank (480), fake loading
 * screen (480), updating screen (480); mentions windows update stuck (1.9K), windows update prank, windows 10 update screen.
 * Line phrases: "make your computer look like it's updating", "prank someone with a fake update".
 * Facts match FakeUpdateScreen (os="win10"): black screen, six spinning dots, starts at 12%, climbs in random steps and
 * restarts after 100%; Update Speed 1–10 (default 3) under More; Pause / Resume; Trigger BSOD Prank / Restore Update.
 */
export function FakeWindowsUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fake windows update screen / fake windows update / windows update screen (~4.2K) */}
      <Section wide id="how-heading" title="Classic Spinner Look">
        <p className={p}>
          This fake Windows update screen copies the Windows 10 version: a black background, a ring of six spinning dots,
          &quot;Working on updates 12% complete.&quot; and the familiar &quot;Don&apos;t turn off your PC. This will take a while.&quot;
          Nothing is downloaded or installed, and the computer stays exactly as it was.
        </p>
        <h3 className={h3}>Percentage Progress</h3>
        <p className={p}>
          The number climbs in small, uneven jumps, just like a real update, and starts again from 0 after 100%, so it never finishes.
          Press Pause to freeze it on one number and the updating screen looks stuck.
        </p>
        <h3 className={h3}>Crash Twist</h3>
        <p className={p}>
          Click Trigger BSOD Prank and the update &quot;fails&quot;: a fake BSOD with a sad face, &quot;Your PC ran into a
          problem and needs to restart&quot;, a climbing percentage and a stop code. Click Restore Update to go back.
        </p>
      </Section>

      {/* Cluster: fake update / fakeupdate / fake update screen (~2K) + windows update prank / computer prank (~600) */}
      <Section wide id="prank-heading" title="Prank Steps">
        <p className={p}>Want to make your computer look like it&apos;s updating? Here is how to prank someone with a fake update:</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open this page on the computer you want to prank.</li>
          <li>Press F or click Fullscreen so the update fills the display. The cursor hides when the mouse is still.</li>
          <li>Walk away and let the percentage climb while they wait.</li>
          <li>Press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Control Summary</h3>
        <Table
          caption="Controls on the fake update screen"
          head={['Control', 'What it does']}
          rows={[
            ['Update Speed (under More)', 'From 1 (slow) to 10 (fast); the default, 3, looks the most believable'],
            ['Pause / Resume', 'Freezes the percentage, so the update seems to hang'],
            ['Trigger BSOD Prank', 'Swaps the update for a blue crash screen'],
            ['Restore Update', 'Brings the update back'],
            ['F / Esc', 'Enter or leave fullscreen'],
          ]}
        />
        <p className={p}>
          Lower speeds suit a long prank where the number should crawl, and higher speeds suit a quick video take where you want it to
          race toward 100%.
        </p>
        <h3 className={h3}>Gentle Rules</h3>
        <ul className={ul}>
          <li>Skip shared work machines, where a Windows update prank could worry the IT team.</li>
          <li>Like any computer prank, reveal the joke within a few minutes, and never use it to stop someone getting real work done.</li>
        </ul>
        <p className={p}>
          Want the crash on its own? Open the <Link href="/fake-blue-screen-of-death" className={link}>fake blue screen of death</Link>{' '}
          for a full fake BSOD, or crack the glass with the <Link href="/broken-screen" className={link}>broken screen prank</Link>.
        </p>
      </Section>

      {/* Who uses it and how: realistic scenarios (replaces the short uses list). */}
      <Section wide id="uses-heading" title="Real Scenarios">
        <h3 className={h3}>Sibling Pranks</h3>
        <p className={p}>
          An older sibling opens the page on the family PC just before a younger brother&apos;s game time, goes fullscreen and presses
          Pause at 87%. He waits, sighs and checks the cable before the laugh comes. It is the easiest way to prank someone with a fake
          update at home, and Esc ends it in a second.
        </p>
        <h3 className={h3}>Video Creators</h3>
        <p className={p}>
          A creator filming a skit about a PC that &quot;always updates at the worst time&quot; records the Windows update screen in
          fullscreen. They set Update Speed high so the number races in one take, then click Trigger BSOD Prank for the punchline.
        </p>
        <h3 className={h3}>IT Classrooms</h3>
        <p className={p}>
          A computer teacher shows the class what a normal update looks like, explains why you should never cut the power while a
          computer installs updates, then switches to the crash screen to show what a failed install can lead to. No real machine is
          put at risk.
        </p>
        <h3 className={h3}>Escape Room Sets</h3>
        <p className={p}>
          Set builders for escape rooms and stage plays put an old laptop on an office or lab desk, set the slowest speed and make your
          computer look like it&apos;s updating for the whole session. Players see a busy machine they can&apos;t use, which fits the
          story.
        </p>
        <h3 className={h3}>Game Night Hosts</h3>
        <p className={p}>
          Friends at a game night slip the page onto the host&apos;s gaming PC while they grab snacks. Like any computer prank, it
          works best short: a minute of &quot;Working on updates&quot;, a groan, then the reveal before the first match starts.
        </p>
      </Section>

      {/* Cluster: generic fake update for other systems + fake loading screen (~480) */}
      <Section wide id="systems-heading" title="Matching Systems">
        <p className={p}>Pick the fake update screen that matches the computer, so the joke lands:</p>
        <Table
          caption="Update pranks for each system"
          head={['System', 'Prank page']}
          rows={[
            ['Windows 11', <Link key="w11" href="/fake-windows-11-update" className={link}>Fake Windows 11 update</Link>],
            ['Windows XP', <Link key="xp" href="/fake-windows-xp-update" className={link}>Fake Windows XP update</Link>],
            ['Windows XP startup', <Link key="xpb" href="/fake-windows-xp-boot" className={link}>Fake Windows XP boot</Link>],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Fake Mac update</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Fake Chrome OS update</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Fake Ubuntu update</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Fake Android update</Link>],
          ]}
        />
        <p className={p}>Each one is a fake loading screen in a browser tab, so any of them runs on any computer.</p>
      </Section>

      {/* Cluster: windows update stuck (~1.9K) / updating screen (~480) */}
      <Section wide id="real-heading" title="Real Freezes">
        <p className={p}>
          If a real updating screen seems frozen, the classic Windows update stuck problem, this page can&apos;t fix it, but these steps
          usually help:
        </p>
        <ul className={ul}>
          <li>Give it time. Large updates can sit on one percentage for a long while.</li>
          <li>Keep a laptop plugged in, since some updates pause or fail on a low battery.</li>
          <li>Watch for drive activity. A blinking drive light means it is still working.</li>
          <li>Only as a last resort, hold the power button to restart. Windows usually rolls back a failed update on its own.</li>
        </ul>
        <p className={p}>
          Not sure which one you&apos;re looking at? A real Windows update screen fills the display with no browser around it; a fake one
          runs in a tab, so pressing Esc reveals the browser straight away.
        </p>
      </Section>
    </div>
  )
}
