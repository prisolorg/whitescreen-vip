import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Blue Screen of Death page (English H1, 1.6K). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan (Keywords Everywhere, US): main keyword ~3 in body; partials blue screen of death (18.1K), bsod screen (18.1K),
 * fake bsod (1.6K), fake blue screen (1.6K); semantic black screen of death (5.4K), critical process died (3.6K), windows blue
 * screen (2.4K); mentions your pc ran into a problem, blue screen prank, bsod simulator. "blue screen" alone (40.5K) belongs to
 * the Blue Screen color page. Line phrases: "make your computer look like it crashed", "prank a friend with a blue screen".
 * Facts match FakeBlueScreen: styles Windows 10 (#0078D7), Windows 11 (#0063B1), Black (new) and Classic (XP/7, #0000AA);
 * 8 stop codes in the settings card, each with its real bug check number on Classic; "Reach 100% in" 10–120 s (default 30); the
 * counter climbs in uneven steps and stops at 100%;
 * Restart counter; the QR block is decorative. Black has no sad face or QR and says "Your device ran into a problem".
 */
export function FakeBsodGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: bsod screen / windows blue screen / black screen of death / bsod simulator (~26K) */}
      <Section wide id="styles-heading" title="Style Menu">
        <p className={p}>
          Pick a look under Style in the settings. Each version of the fake blue screen of death matches a real Windows blue
          screen or the newer black screen of death, so it works as a simple BSOD simulator in any browser:
        </p>
        <Table
          caption="Crash screen styles"
          head={['Style', 'What it shows']}
          rows={[
            ['Windows 10', 'The classic BSOD screen: bright blue, a sad face :(, a percentage counter, a QR-style block and a stop code'],
            ['Windows 11', 'The same layout in a deeper blue'],
            ['Black (new)', 'The black version newer Windows 11 releases use, with no sad face or QR block'],
            ['Classic (XP/7)', 'Deep blue with white technical text, a STOP code and a crash-dump counter'],
          ]}
        />
        <h3 className={h3}>Black Variant</h3>
        <p className={p}>
          It reads &quot;Your device ran into a problem&quot; instead of &quot;Your PC&quot;, drops the sad face and QR block, and keeps
          just the message, the percentage and the code.
        </p>
      </Section>

      {/* Cluster: blue screen of death / your pc ran into a problem / critical process died (~22K) */}
      <Section wide id="error-heading" title="Message and Counter">
        <p className={p}>
          The modern screens read &quot;Your PC ran into a problem and needs to restart. We&apos;re just collecting some error info, and
          then we&apos;ll restart for you.&quot; Like a real BSOD, the counter below climbs in uneven jumps and stops at
          100%.
        </p>
        <h3 className={h3}>Error Codes</h3>
        <p className={p}>Choose one of eight real codes under Stop code. Critical process died is the one most people recognize:</p>
        <ul className={ul}>
          <li>CRITICAL_PROCESS_DIED and SYSTEM_SERVICE_EXCEPTION</li>
          <li>IRQL_NOT_LESS_OR_EQUAL and PAGE_FAULT_IN_NONPAGED_AREA</li>
          <li>KMODE_EXCEPTION_NOT_HANDLED and MEMORY_MANAGEMENT</li>
          <li>DPC_WATCHDOG_VIOLATION and VIDEO_TDR_FAILURE</li>
        </ul>
        <h3 className={h3}>Counter Timing</h3>
        <p className={p}>
          The &quot;Reach 100% in&quot; slider runs from about 10 seconds to 2 minutes (30 seconds by default). Press Restart counter to
          send it back to 0%.
        </p>
      </Section>

      {/* Cluster: fake bsod / bsod prank / blue screen prank / blue screen of death prank (~2.6K) */}
      <Section wide id="prank-heading" title="Crash Staging">
        <p className={p}>Want to make your computer look like it crashed? A fake BSOD takes seconds to set up:</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open this page on the PC you want to prank and choose the style that matches it.</li>
          <li>Double-tap the screen or press F to go fullscreen.</li>
          <li>Step away. The counter climbs, and the cursor hides once the mouse is still.</li>
          <li>Press Esc to end the joke. Nothing on the computer changes.</li>
        </ol>
        <h3 className={h3}>Update Combo</h3>
        <p className={p}>
          For a bigger reaction, open the <Link href="/fake-windows-update-screen" className={link}>fake Windows update screen</Link> first,
          then tap Trigger BSOD Prank so the update &quot;crashes&quot; into a fake BSOD. On a phone or tablet, the{' '}
          <Link href="/broken-screen" className={link}>broken screen prank</Link> works better.
        </p>
        <h3 className={h3}>Kind Reveals</h3>
        <p className={p}>
          This kind of prank can genuinely worry someone with unsaved work. When you prank a friend with a blue screen, reveal it quickly,
          skip shared work machines, and never use it to make someone think they need a paid repair. This page is not affiliated with
          Microsoft.
        </p>
      </Section>

      {/* Who uses it and how: realistic scenarios as a numbered list. */}
      <Section wide id="stories-heading" title="Crash Stories">
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>
            <strong className="text-foreground">Roommates.</strong> One roommate opens the Windows 10 style on the shared desktop, sets
            Reach 100% in to 2 minutes and waits by the door. It is an easy way to make your computer look like it crashed for exactly as
            long as the joke stays funny.
          </li>
          <li>
            <strong className="text-foreground">Skit makers.</strong> A creator filming a &quot;worst day at the office&quot; sketch picks
            Black (new) for a modern look, sets 10 seconds so it hits 100% in one take, and records the BSOD screen in fullscreen.
          </li>
          <li>
            <strong className="text-foreground">IT trainers.</strong> A help desk trainer shows new staff the critical process died code
            and walks through what to write down before a user calls for support.
          </li>
          <li>
            <strong className="text-foreground">Escape room designers.</strong> An office or lab set shows the Classic (XP/7) style on an
            old monitor, and the code at the bottom becomes the clue for the next lock.
          </li>
          <li>
            <strong className="text-foreground">Teen gamers.</strong> Before a match, one friend leaves it up on the host&apos;s gaming PC
            to prank a friend with a blue screen, then presses Esc the moment the groan comes.
          </li>
        </ol>
      </Section>

      {/* Head-term repair intent: blue screen of death / windows blue screen */}
      <Section wide id="real-heading" title="Genuine Crashes">
        <p className={p}>
          A real Windows blue screen, also called the blue screen of death, means Windows stopped to protect itself. Most of the time,
          these steps fix it:
        </p>
        <ul className={ul}>
          <li>Write down the stop code shown at the bottom of the screen.</li>
          <li>Restart and install the latest Windows and driver updates.</li>
          <li>Undo anything new: a recent app, driver or piece of hardware.</li>
          <li>If it keeps happening, search online for that exact code.</li>
        </ul>
        <p className={p}>
          Not sure which you&apos;re seeing? A fake blue screen runs in a browser tab, so pressing Esc brings the browser back straight
          away.
        </p>
      </Section>
    </div>
  )
}
