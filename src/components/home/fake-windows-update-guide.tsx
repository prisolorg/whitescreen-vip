import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for /fake-windows-update-screen (H1: Fake Windows Update Screen, 1.9K). Headings are 2–3 words on related terms,
 * without the H1. Keyword plan (Keywords Everywhere, US, Dec 2026): main keyword 2× in body (glance + FAQ); partials
 * fake windows update (880), windows update screen (880), fake update screen (720), each ≥2; semantics fake loading screen (480),
 * fake windows 11 update (320), windows xp boot screen (140), each ≥2; mentions once: windows 11 update screen, windows update
 * prank, working on updates, configuring windows updates, windows 7 update screen, windows xp setup screen.
 * Line phrases (exactly 2× each): "make your computer look like it's updating", "prank a friend with a fake update".
 * Facts match FakeUpdateScreen: Windows version 11 / 10 / 7 / XP / XP boot; Update time 5–120 min (default 30);
 * Start at 0–90% (default 10); Pause / Resume; Restart; Trigger BSOD Prank / Restore Update; holds 3 s at 100% then restarts.
 * XP boot has no percentage, so Update time, Start at and Restart are hidden for it.
 */
export function FakeWindowsUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fake windows update / windows update screen / fake windows 11 update / windows xp boot screen */}
      <Section wide id="how-heading" title="Windows Versions">
        <p className={p}>
          Pick a version under Windows version in the settings card. Each one copies a real windows update screen from its era, and
          nothing is downloaded or installed: the computer stays exactly as it was.
        </p>
        <h3 className={h3}>Eleven Ring</h3>
        <p className={p}>
          The fake Windows 11 update shows a white ring spinning on black, &quot;Working on updates&quot;, the percentage underneath
          and &quot;Please keep your computer on and plugged in.&quot; It is the closest match to the windows 11 update screen people
          see today.
        </p>
        <h3 className={h3}>Ten Dots</h3>
        <p className={p}>
          The Windows 10 look has a ring of six spinning dots, &quot;Working on updates 10% complete.&quot; and &quot;Don&apos;t turn
          off your PC. This will take a while.&quot;
        </p>
        <h3 className={h3}>Seven Blue</h3>
        <p className={p}>
          The windows 7 update screen is a blue glow with a small spinner, &quot;Configuring Windows updates&quot;, the percentage and
          &quot;Do not turn off your computer.&quot;
        </p>
        <h3 className={h3}>XP Setup Bars</h3>
        <p className={p}>
          XP gives you the blue windows xp setup screen with a blocky progress bar and &quot;Installing update 2 of 18&quot; style
          messages, a fake update screen for anyone who remembers the 2000s.
        </p>
        <h3 className={h3}>XP Boot Logo</h3>
        <p className={p}>
          XP boot is the windows xp boot screen: the logo on black with three blue blocks sliding along the bar. It has no percentage,
          so Pause simply stops the blocks.
        </p>
      </Section>

      {/* Cluster: fake update / update prank + line phrases */}
      <Section wide id="prank-heading" title="Prank Steps">
        <p className={p}>Want to make your computer look like it&apos;s updating? Here is how to prank a friend with a fake update:</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Pick the Windows version that matches their computer.</li>
          <li>Set Update time and Start at, for example 60 min from 10%, or 10 min from 80% for a quick finish.</li>
          <li>Click Go fullscreen or press F. The cursor hides when the mouse is still.</li>
          <li>Walk away and let the percentage climb, then press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Control Summary</h3>
        <Table
          caption="Controls in the settings card"
          head={['Control', 'What it does']}
          rows={[
            ['Windows version', '11, 10, 7, XP setup or XP boot'],
            ['Update time', '5 to 120 minutes from 0 to 100%; the default is 30'],
            ['Start at', 'The first percentage shown, 0 to 90%; the default is 10%'],
            ['Pause / Resume', 'Freezes the percentage, so the update seems to hang'],
            ['Restart', 'Starts the run again from your Start at value'],
            ['Trigger BSOD Prank', 'Swaps the update for a blue crash screen; Restore Update brings it back'],
          ]}
        />
        <p className={p}>
          At 100% the screen holds for three seconds and then starts over, so the update never really finishes. Click Trigger BSOD
          Prank and it &quot;fails&quot; instead, with a sad face, a stop code and its own climbing number.
        </p>
        <h3 className={h3}>Gentle Rules</h3>
        <ul className={ul}>
          <li>Skip shared work machines, where a windows update prank could worry the IT team.</li>
          <li>Reveal the joke within a few minutes, and never use it to stop someone getting real work done.</li>
        </ul>
        <p className={p}>
          Want the crash on its own? Open the <Link href="/fake-blue-screen-of-death" className={link}>fake blue screen of death</Link>{' '}
          for a full fake BSOD, or crack the glass with the <Link href="/broken-screen" className={link}>broken screen prank</Link>.
        </p>
      </Section>

      {/* Who uses it and how: realistic scenarios, persona H3s. */}
      <Section wide id="uses-heading" title="Real Scenarios">
        <h3 className={h3}>Sibling Pranks</h3>
        <p className={p}>
          An older sibling opens the page on the family PC just before a younger brother&apos;s game time, sets up a fake Windows 11 update, goes
          fullscreen and presses Pause at 87%. He waits, sighs and checks the cable before the laugh comes. It is the easiest way to
          prank a friend with a fake update at home, and Esc ends it in a second.
        </p>
        <h3 className={h3}>Video Creators</h3>
        <p className={p}>
          A creator filming a skit about a PC that &quot;always updates at the worst time&quot; sets Update time to 5 min and Start at
          to 80%, so the number reaches 100% in one take, then clicks Trigger BSOD Prank for the punchline.
        </p>
        <h3 className={h3}>IT Classrooms</h3>
        <p className={p}>
          A computer teacher switches from Windows 7 to 10 to 11 to show how the update screen changed, explains why you should never
          cut the power while a computer installs updates, then shows the crash screen. No real machine is put at risk.
        </p>
        <h3 className={h3}>Retro Stage Props</h3>
        <p className={p}>
          A theatre crew needs a 2003 office scene, so an old laptop runs the windows xp boot screen through the whole act. For a
          modern set they pick Windows 10 with a 120 min update time to make your computer look like it&apos;s updating all night.
        </p>
        <h3 className={h3}>Game Night Hosts</h3>
        <p className={p}>
          Friends at a game night slip the page onto the host&apos;s gaming PC while they grab snacks. It works best short: a minute
          of &quot;Working on updates&quot;, a groan, then the reveal before the first match starts.
        </p>
      </Section>

      {/* Cluster: generic fake update for other systems + fake loading screen (~480) */}
      <Section wide id="systems-heading" title="Matching Systems">
        <p className={p}>Every fake Windows update look lives on this page; other systems have their own fake loading screen:</p>
        <Table
          caption="Update pranks for each system"
          head={['System', 'Prank page']}
          rows={[
            ['Windows 11, 10, 7, XP', 'This page: the Windows version picker'],
            ['Mac', <Link key="mac" href="/fake-mac-update" className={link}>Fake Mac update</Link>],
            ['Chromebook', <Link key="cros" href="/fake-chrome-os-update" className={link}>Fake Chrome OS update</Link>],
            ['Ubuntu / Linux', <Link key="ub" href="/fake-ubuntu-update" className={link}>Fake Ubuntu update</Link>],
            ['Android', <Link key="and" href="/fake-android-update" className={link}>Fake Android update</Link>],
          ]}
        />
        <p className={p}>Each fake loading screen runs in a browser tab, so any of them works on any computer.</p>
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
          Not sure which one you&apos;re looking at? A real Windows update screen fills the display with no browser around it; a fake update screen
          runs in a tab, so pressing Esc reveals the browser straight away.
        </p>
      </Section>
    </div>
  )
}
