import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Android Update page, H1 "Fake Android Update Screen" (English). The main keyword sits in the H1
 * only; other headings describe the task. Order follows search demand: fakeupdate / fake update / update screen / android
 * update screen / fake software update android (~210) → phone system update screen / fake android (~70). "fake windows
 * update screen" (~1.5K) belongs to the Fake Windows Update Screen page and is linked; phone brand names are left out.
 * Facts match FakeUpdateScreen (os="android"): black screen, a dashed green spinning ring, "Installing system update",
 * a green bar and the percentage; starts at 12%, climbs in random steps, restarts after 100%; Update Speed 1–10 (default 3);
 * Pause / Resume; Trigger BSOD Prank shows a Windows-style crash screen. In fullscreen a tap brings back the exit button.
 */
export function FakeAndroidUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fakeupdate / fake update / update screen / android update screen / fake software update android (~210) */}
      <Section wide id="what-heading" title="A Dashed Green Ring and “Installing System Update”">
        <p className={p}>
          The fake Android update shows a black screen with a dashed green ring spinning in the middle, the words &quot;Installing system
          update&quot;, a green progress bar and a percentage below it. Nothing is downloaded or installed, and the phone stays exactly as
          it was.
        </p>
        <h3 className={h3}>A Percentage That Loops</h3>
        <p className={p}>
          The bar starts at 12% and creeps up in uneven jumps. After 100% it drops back to 0 and starts again, so the phone looks stuck
          updating for as long as you like.
        </p>
      </Section>

      {/* Cluster: phone system update screen / fake android (~70) */}
      <Section wide id="prank-heading" title="Pranking a Phone or Tablet">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open the fake Android update in the browser on the phone or tablet you want to prank.</li>
          <li>Open More and set Update Speed to 1 or 2 so it crawls.</li>
          <li>Tap Fullscreen, then hand the phone back or leave it face up on the table.</li>
          <li>Reveal the joke before anyone tries to restart the phone.</li>
        </ol>
        <h3 className={h3}>Slowing It Down or Freezing It</h3>
        <ul className={ul}>
          <li>Update Speed runs from 1 (slow) to 10 (fast). The default, 3, looks believable.</li>
          <li>Pause holds the bar on one number so the update seems stuck. Resume starts it again.</li>
          <li>
            Trigger BSOD Prank swaps in a blue computer crash screen. It&apos;s Windows-style, so on a phone it works better as a silly twist
            than a convincing one.
          </li>
        </ul>
        <h3 className={h3}>Getting Out of Fullscreen</h3>
        <p className={p}>
          Tap the screen to bring back the exit button, or use your phone&apos;s back gesture. On a computer, press Esc.
        </p>
      </Section>

      <Section wide id="phones-heading" title="Which Phones and Browsers It Works On">
        <p className={p}>
          The fake Android update runs in any modern mobile browser with nothing to install. On most Android browsers, fullscreen hides the
          address bar and navigation for the most convincing look. On an iPhone, Safari doesn&apos;t allow true fullscreen, so the screen
          fills the browser window instead.
        </p>
      </Section>

      <Section wide id="computer-heading" title="Pranking a Computer Instead">
        <p className={p}>
          Use the <Link href="/fake-windows-10-update" className={link}>fake Windows update screen</Link> on a PC or the{' '}
          <Link href="/fake-mac-update" className={link}>fake Mac update</Link> on a MacBook. This page is an independent simulation and is
          not affiliated with Google or any phone maker.
        </p>
      </Section>
    </div>
  )
}
