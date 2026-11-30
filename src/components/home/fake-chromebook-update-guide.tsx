import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Chrome OS Update page, H1 "Fake Chromebook Update Screen" (English). The main keyword sits in the
 * H1 only; other headings describe the task. Order follows search demand: fake chromebook / fake chrome update /
 * chromebook update(ing) screen / fake chromebook update screen (~600) → chromebook pranks / fake loading screen / fake
 * screen update (~860) → broken / cracked chromebook screen prank (~280, linked). Generic "fake update(r)" (~2K) belongs to
 * the Fake Windows Update Screen page; "chromebook simulator / emulator" and hacking terms are off-intent and left out.
 * Facts match FakeUpdateScreen (os="chrome"): dark gray screen, a ring in blue, yellow, red and green, "Updating your
 * device", a thin blue bar and the percentage; starts at 12%, climbs in random steps, restarts after 100%; Update Speed
 * 1–10 (default 3); Pause / Resume; Trigger BSOD Prank shows a Windows-style crash screen.
 */
export function FakeChromebookUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fake chromebook / fake chrome update / chromebook update screen / chromebook updating screen (~600) */}
      <Section wide id="what-heading" title="A Four-Color Ring and a Slow Blue Bar">
        <p className={p}>
          The fake Chromebook update shows a dark gray screen with a spinning ring in blue, yellow, red and green, the words &quot;Updating
          your device&quot;, a thin blue progress bar and a percentage underneath. Nothing is downloaded, and the laptop stays exactly as it
          was.
        </p>
        <h3 className={h3}>Progress That Never Finishes</h3>
        <p className={p}>
          The bar starts at 12% and creeps forward in uneven jumps. After 100% it drops back to 0 and starts again, so the update never
          ends.
        </p>
      </Section>

      {/* Cluster: chromebook pranks / fake loading screen / fake screen update / updating screen (~860) */}
      <Section wide id="prank-heading" title="Pranking a Chromebook in Four Steps">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open the fake Chromebook update on the laptop you want to prank.</li>
          <li>Open More and set Update Speed to 1 or 2 so the bar crawls.</li>
          <li>Press F or click Fullscreen. The browser disappears, and the cursor hides when the mouse is still.</li>
          <li>Press Esc to end the joke.</li>
        </ol>
        <h3 className={h3}>Speed, Pause and the Crash Button</h3>
        <ul className={ul}>
          <li>Update Speed runs from 1 (slow) to 10 (fast). The default, 3, looks believable.</li>
          <li>Pause freezes the bar on one number, so the update seems stuck. Resume starts it again.</li>
          <li>
            Trigger BSOD Prank swaps in a blue crash screen. It&apos;s a Windows-style screen, so anyone who knows Chromebooks may spot the
            joke.
          </li>
        </ul>
        <h3 className={h3}>School and Work Chromebooks</h3>
        <p className={p}>
          It runs like any website, so it needs no extension, app or admin rights, and changes nothing on the laptop. Follow your
          school&apos;s or workplace&apos;s rules, and reveal the prank before anyone misses a lesson or a meeting.
        </p>
      </Section>

      <Section wide id="video-heading" title="A Loading Screen for Videos and Presentations">
        <p className={p}>
          Need an &quot;updating&quot; moment in a class video, a tech tutorial or a slide deck? Pause the fake Chromebook update on a
          believable number, then screen-record it or take a screenshot with your device&apos;s own tools.
        </p>
      </Section>

      {/* Cluster: fake broken chromebook screen / cracked chromebook screen prank / broken screen prank chromebook (~280) */}
      <Section wide id="more-heading" title="Cracked Glass and Windows-Style Updates">
        <p className={p}>
          Want a fake broken Chromebook screen instead? The <Link href="/broken-screen" className={link}>broken screen prank</Link> shows
          cracked glass in fullscreen. Pranking a PC? Use the{' '}
          <Link href="/fake-windows-10-update" className={link}>fake Windows update screen</Link>. This page is an independent simulation and
          is not affiliated with Google.
        </p>
      </Section>
    </div>
  )
}
