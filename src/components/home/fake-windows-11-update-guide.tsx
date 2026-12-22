import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Windows 11 Update page (English). The main keyword sits in the H1 only; other headings describe
 * the task. It targets the Windows 11 keywords (~2.5K); the generic "fake windows update screen" terms belong to
 * /fake-windows-update-screen, linked below. Facts match FakeUpdateScreen (os="win11"): black screen, spinning ring,
 * "Working on updates", the percentage on its own line, "Please keep your computer on and plugged in."; starts at 12%,
 * climbs in random steps, restarts after 100%; Update Speed 1–10 (default 3); Pause / Resume; Trigger BSOD Prank.
 */
export function FakeWindows11UpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fake windows 11 update / fake windows update screen windows 11 / windows 11 update screen (~2.2K) */}
      <Section wide id="how-heading" title="A Black Screen, a Spinning Ring and a Climbing Number">
        <p className={p}>
          The fake Windows 11 update copies the newer, simpler update screen: a black background, a thin spinning ring, &quot;Working on
          updates&quot;, the percentage on its own line and &quot;Please keep your computer on and plugged in.&quot; Nothing is
          installed, and the PC stays exactly as it was.
        </p>
        <h3 className={h3}>Freezing It Mid-Update</h3>
        <p className={p}>
          The number starts at 12% and creeps up in uneven jumps, then begins again after 100%. Press Pause to hold it on one number, and
          the update seems to hang the way real ones sometimes do.
        </p>
        <h3 className={h3}>Adding a Crash</h3>
        <p className={p}>
          Click Trigger BSOD Prank and the update gives way to a blue crash screen with a sad face and a stop code. Click Restore Update to
          bring the ring back.
        </p>
      </Section>

      {/* Cluster: fake update screen windows 11 / fake update windows 11 / screen prank windows 11 (~310) */}
      <Section wide id="prank-heading" title="Setting It Up on a Windows 11 PC">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open the fake Windows 11 update on the PC you want to prank.</li>
          <li>Press F or click Fullscreen. The browser and taskbar disappear, and the cursor hides when the mouse is still.</li>
          <li>Leave it running while the ring spins and the percentage climbs.</li>
          <li>Press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Speed and Other Controls</h3>
        <ul className={ul}>
          <li>Update Speed, under More, runs from 1 (slow) to 10 (fast). The default, 3, looks the most believable.</li>
          <li>Pause and Resume stop and restart the percentage.</li>
          <li>Trigger BSOD Prank and Restore Update switch between the update and the crash screen.</li>
        </ul>
        <h3 className={h3}>Keeping the Joke Light</h3>
        <p className={p}>
          Skip shared work machines and reveal the prank within a few minutes. This is an independent simulation, not affiliated with
          Microsoft.
        </p>
      </Section>

      {/* Cluster: windows 11 loading / upgrade screen (~40) + links for the generic terms */}
      <Section wide id="compare-heading" title="How It Differs From Windows 10 and XP">
        <Table
          caption="Which fake Windows update screen to use"
          head={['Screen', 'Looks like', 'Page']}
          rows={[
            ['Windows 11', 'Black screen, spinning ring, percentage on its own line', 'This page'],
            ['Windows 10', 'Six spinning dots and "Working on updates 12% complete."', <Link key="w10" href="/fake-windows-update-screen" className={link}>Fake Windows update screen</Link>],
            ['Windows XP', 'Blue installer counting "Installing update N of 18"', <Link key="xp" href="/fake-windows-xp-update" className={link}>Fake Windows XP update</Link>],
            ['Crash screen', 'Blue or black screen of death with a stop code', <Link key="bsod" href="/fake-blue-screen-of-death" className={link}>Fake blue screen of death</Link>],
          ]}
        />
        <p className={p}>Match the screen to the PC: a fake Windows 11 update on an older machine gives the joke away.</p>
      </Section>

      {/* Cluster: windows 11 loading screen stuck / upgrade screen (~40) */}
      <Section wide id="real-heading" title="When a Real Update Hangs">
        <p className={p}>
          A real Windows 11 loading or upgrade screen can sit on one number for a long time. Keep the PC plugged in, watch for drive
          activity and give it time before you hold the power button to restart.
        </p>
      </Section>
    </div>
  )
}
