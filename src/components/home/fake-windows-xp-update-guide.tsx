import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Windows XP Update page (English). The main keyword sits in the H1 only; other headings describe
 * the task. Order follows search demand: fakeupdate / fake updates (~1.8K, generic, mostly owned by the Fake Windows Update
 * Screen page and linked) → windows update prank (~140) → windows xp fake update (~40).
 * Facts match FakeUpdateScreen (os="winxp-update"): deep blue #001D85, yellow spinning ring, "Please wait...",
 * "Installing update N of 18..." (N = percent ÷ 5, from 1 to 18; starts at 2), yellow "Do not turn off or unplug your
 * computer." No progress bar. Update Speed 1–10 (default 3); Pause / Resume; Trigger BSOD Prank / Restore Update.
 */
export function FakeWindowsXpUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fakeupdate / fake updates (~1.8K) + windows xp fake update */}
      <Section wide id="what-heading" title="Deep Blue, a Yellow Spinner and 18 Updates">
        <p className={p}>
          The fake Windows XP update brings back the early-2000s install screen: a deep blue background, a spinning yellow ring,
          &quot;Please wait...&quot;, a line counting &quot;Installing update 2 of 18...&quot; and a yellow &quot;Do not turn off or unplug
          your computer.&quot; warning. Nothing is installed, and the computer stays exactly as it was.
        </p>
        <h3 className={h3}>How the Update Count Moves</h3>
        <p className={p}>
          The count ticks up at an uneven pace, lingers on &quot;18 of 18&quot; near the end, then starts again from 1, so the install
          never finishes.
        </p>
        <h3 className={h3}>The Crash-Screen Ending</h3>
        <p className={p}>
          Press Trigger BSOD Prank to swap the installer for a blue &quot;Your PC ran into a problem&quot; screen with a stop code, then
          Restore Update to go back. It uses the modern crash layout rather than the XP-era one.
        </p>
      </Section>

      {/* Cluster: windows update prank (~140) */}
      <Section wide id="prank-heading" title="Pulling the Prank on a Friend">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open the fake Windows XP update on the computer you want to prank.</li>
          <li>Press F or click Fullscreen. The browser disappears, and the cursor hides when the mouse is still.</li>
          <li>Walk away and let the update count climb.</li>
          <li>Press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Slow, Fast or Frozen</h3>
        <ul className={ul}>
          <li>Open More and set Update Speed to 1 for a painfully slow install, or 10 to race through all 18.</li>
          <li>Press Pause to freeze the count on one update, so it looks stuck.</li>
        </ul>
        <h3 className={h3}>Playing It Fair</h3>
        <p className={p}>
          Pick someone who will laugh, and end it before they reach for the power cable. This is an independent simulation, not affiliated
          with Microsoft.
        </p>
      </Section>

      <Section wide id="uses-heading" title="Retro Props for Videos and Throwback Posts">
        <p className={p}>
          A blue XP-era installer instantly says &quot;early 2000s&quot;. Use it as a background in a period sketch, a nostalgia video, a
          classroom lesson on how computers used to update, or a throwback post. Pause it on a believable number before you record.
        </p>
      </Section>

      <Section wide id="more-heading" title="Newer Windows Versions and the XP Startup Screen">
        <p className={p}>
          Pranking a modern PC? Use the <Link href="/fake-windows-update-screen" className={link}>fake Windows update screen</Link> or the{' '}
          <Link href="/fake-windows-11-update" className={link}>fake Windows 11 update</Link>, so the screen matches the machine. For the
          classic startup logo and its scrolling blue blocks, open the{' '}
          <Link href="/fake-windows-xp-boot" className={link}>fake Windows XP boot</Link>.
        </p>
      </Section>
    </div>
  )
}
