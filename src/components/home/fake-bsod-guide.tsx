import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Blue Screen of Death page (English). The main keyword sits in the H1 only; other headings describe
 * the task. Order follows search demand: Windows blue screen styles (~4.1K + head) → error screen, stop codes and message
 * (~4.5K) → prank and crash screen (~2.3K) → what to do about a real one (head-term repair intent).
 * Facts match FakeBlueScreen: styles Windows 10 (#0078D7), Windows 11 (#0063B1), Black (new) and Classic (XP/7, #0000AA);
 * 8 stop codes under More; "Reach 100% in" 10–120 s (default 30); the counter climbs in uneven steps and stops at 100%;
 * Restart counter; the QR block is decorative. Black has no sad face or QR and says "Your device ran into a problem".
 */
export function FakeBsodGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: windows blue screen / windows bsod / blue screen windows 11 (~4.1K) + blue screen of death (~6.9K) */}
      <Section wide id="styles-heading" title="Four Crash-Screen Styles">
        <p className={p}>
          Pick a look from the Style menu under the preview. Each version of the fake blue screen of death matches a real Windows stop
          error:
        </p>
        <Table
          caption="Fake blue screen of death styles"
          head={['Style', 'What it shows']}
          rows={[
            ['Windows 10', 'Bright blue, a sad face :(, a percentage counter, a QR-style block and a stop code'],
            ['Windows 11', 'The same layout in a deeper blue'],
            ['Black (new)', 'The black screen newer Windows 11 releases use, with no sad face or QR block'],
            ['Classic (XP/7)', 'Deep blue with white technical text, a STOP code and a crash-dump counter'],
          ]}
        />
        <h3 className={h3}>What&apos;s Different on the Black Version</h3>
        <p className={p}>
          It reads &quot;Your device ran into a problem&quot; instead of &quot;Your PC&quot;, drops the sad face and QR block, and keeps
          just the message, the percentage and the stop code.
        </p>
      </Section>

      {/* Cluster: error screen / windows error screen / blue error screen (~4.3K) + text / image / "your pc ran into a problem" */}
      <Section wide id="error-heading" title="The Error Message, Counter and Stop Codes">
        <p className={p}>
          The modern screens read &quot;Your PC ran into a problem and needs to restart. We&apos;re just collecting some error info, and
          then we&apos;ll restart for you.&quot; Below it, a counter climbs in uneven jumps and stops at 100%, just like the real thing.
        </p>
        <h3 className={h3}>Picking a Stop Code</h3>
        <p className={p}>Open More and choose one of eight real stop codes:</p>
        <ul className={ul}>
          <li>CRITICAL_PROCESS_DIED and SYSTEM_SERVICE_EXCEPTION</li>
          <li>IRQL_NOT_LESS_OR_EQUAL and PAGE_FAULT_IN_NONPAGED_AREA</li>
          <li>KMODE_EXCEPTION_NOT_HANDLED and MEMORY_MANAGEMENT</li>
          <li>DPC_WATCHDOG_VIOLATION and VIDEO_TDR_FAILURE</li>
        </ul>
        <h3 className={h3}>Setting How Fast It Reaches 100%</h3>
        <p className={p}>
          The &quot;Reach 100% in&quot; slider runs from about 10 seconds to 2 minutes (30 seconds by default). Press Restart counter to
          send it back to 0%.
        </p>
      </Section>

      {/* Cluster: blue screen of death prank / bsod prank (~790) + computer / windows crash screen (~1.5K) */}
      <Section wide id="prank-heading" title="Staging the Crash on a Friend’s PC">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open the fake blue screen of death on the PC you want to prank and choose the style that matches it.</li>
          <li>Double-tap the screen or press F to go fullscreen.</li>
          <li>Step away. The counter climbs, and the cursor hides once the mouse is still.</li>
          <li>Press Esc to end the joke. Nothing on the computer changes.</li>
        </ol>
        <h3 className={h3}>Start With a Fake Update</h3>
        <p className={p}>
          For a bigger reaction, open the <Link href="/fake-windows-10-update" className={link}>fake Windows update screen</Link> first,
          then tap Trigger BSOD Prank so the update &quot;crashes&quot;. On a phone or tablet, the{' '}
          <Link href="/broken-screen" className={link}>broken screen prank</Link> works better.
        </p>
        <h3 className={h3}>Keeping It Kind</h3>
        <p className={p}>
          A crash screen can genuinely worry someone with unsaved work. Reveal the joke quickly, skip shared work machines, and never use
          it to make someone think they need a paid repair. This page is not affiliated with Microsoft.
        </p>
      </Section>

      {/* Head-term repair intent: blue screen of death / screen of death (~890) */}
      <Section wide id="real-heading" title="Seeing a Real Crash Screen?">
        <p className={p}>A real blue screen of death means Windows stopped to protect itself. Most of the time, these steps fix it:</p>
        <ul className={ul}>
          <li>Write down the stop code shown at the bottom of the screen.</li>
          <li>Restart and install the latest Windows and driver updates.</li>
          <li>Undo anything new: a recent app, driver or piece of hardware.</li>
          <li>If it keeps happening, search online for that exact stop code.</li>
        </ul>
        <p className={p}>
          Not sure which you&apos;re seeing? The fake blue screen of death runs in a browser tab, so pressing Esc brings the browser back
          straight away.
        </p>
      </Section>
    </div>
  )
}
