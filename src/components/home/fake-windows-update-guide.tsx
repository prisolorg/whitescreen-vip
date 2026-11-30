import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for /fake-windows-10-update, which owns "fake windows update screen" (English). The main keyword sits in the
 * H1 only; other headings describe the task. Order follows search demand: fake windows update screen (~20K) → fake update
 * prank setup (~6.3K generic "fake update" + prank) → other systems (~6K generic) → real update or loading screen stuck (~3.9K).
 * Facts match FakeUpdateScreen (os="win10"): black screen, six spinning dots, starts at 12%, climbs in random steps and
 * restarts after 100%; Update Speed 1–10 (default 3) under More; Pause / Resume; Trigger BSOD Prank / Restore Update.
 */
export function FakeWindowsUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fake windows update screen / fake windows update / windows update fake (~20K) */}
      <Section wide id="how-heading" title="The “Working on Updates” Screen, Recreated">
        <p className={p}>
          This fake Windows update screen copies the Windows 10 update screen: a black background, a ring of six spinning dots,
          &quot;Working on updates 12% complete.&quot; and the familiar &quot;Don&apos;t turn off your PC. This will take a while.&quot;
          Nothing is downloaded or installed, and the computer stays exactly as it was.
        </p>
        <h3 className={h3}>How the Percentage Moves</h3>
        <p className={p}>
          The number climbs in small, uneven jumps, just like a real update, and starts again from 0 after 100%, so it never finishes.
          Press Pause to freeze it on one number and the update looks stuck.
        </p>
        <h3 className={h3}>The Blue Crash-Screen Twist</h3>
        <p className={p}>
          Click Trigger BSOD Prank and the fake Windows update &quot;fails&quot;: a blue screen with a sad face, &quot;Your PC ran into a problem and
          needs to restart&quot;, a climbing percentage and a stop code. Click Restore Update to go back.
        </p>
      </Section>

      {/* Cluster: fake update / fakeupdate / fake update screen (~6.1K) + windows update prank (~200) */}
      <Section wide id="prank-heading" title="How to Prank Someone With It">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open the fake Windows update on the computer you want to prank.</li>
          <li>Press F or click Fullscreen. The browser disappears, and the cursor hides when the mouse is still.</li>
          <li>Walk away and let the percentage climb while they wait.</li>
          <li>Press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Every Control at a Glance</h3>
        <Table
          caption="Controls on the fake Windows update screen"
          head={['Control', 'What it does']}
          rows={[
            ['Update Speed (under More)', 'From 1 (slow) to 10 (fast); the default, 3, looks the most believable'],
            ['Pause / Resume', 'Freezes the percentage, so the update seems to hang'],
            ['Trigger BSOD Prank', 'Swaps the update for a blue crash screen'],
            ['Restore Update', 'Brings the update screen back'],
            ['F / Esc', 'Enter or leave fullscreen'],
          ]}
        />
        <h3 className={h3}>Keeping It Harmless</h3>
        <ul className={ul}>
          <li>Skip shared work machines, where a &quot;stuck update&quot; could worry the IT team.</li>
          <li>Reveal the joke within a few minutes, and never use it to stop someone getting real work done.</li>
        </ul>
        <p className={p}>
          Want the crash on its own? Open the <Link href="/fake-blue-screen-of-death" className={link}>fake blue screen of death</Link>, or
          crack the glass with the <Link href="/broken-screen" className={link}>broken screen prank</Link>.
        </p>
      </Section>

      {/* Cluster: generic fake update for other systems (part of ~6.1K) + windows 10 update screen */}
      <Section wide id="systems-heading" title="Windows 11, XP and Other Systems">
        <p className={p}>Pick the fake update that matches the computer, so the joke lands:</p>
        <Table
          caption="Fake update screens for each system"
          head={['System', 'Fake update screen']}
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
      </Section>

      {/* Cluster: windows update screen / updating screen (~3K) + windows loading / restart screen (~870) */}
      <Section wide id="real-heading" title="Is a Real Update Stuck?">
        <p className={p}>
          If a real updating or loading screen seems frozen, this page can&apos;t fix it, but these steps usually help:
        </p>
        <ul className={ul}>
          <li>Give it time. Large updates can sit on one percentage for a long while.</li>
          <li>Watch for drive activity. A blinking drive light means it is still working.</li>
          <li>Only as a last resort, hold the power button to restart. Windows usually rolls back a failed update on its own.</li>
        </ul>
        <p className={p}>
          Not sure which one you&apos;re looking at? A fake Windows update screen runs in a browser tab, so pressing Esc reveals the browser
          straight away.
        </p>
      </Section>
    </div>
  )
}
