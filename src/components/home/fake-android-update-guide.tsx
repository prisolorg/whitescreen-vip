import Link from 'next/link'
import { Section, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Android Update page, H1 "Fake Android Update Screen" (English). Headings are 2–3 words on related
 * terms, without the H1. Keyword plan: main keyword in the glance answer and one FAQ; partials android update screen /
 * fake update screen / fake update ×2; semantic phone prank / android system update / installing system update ×2; line
 * phrases "make your phone look like it's updating" and "prank someone with a fake system update" ×2. "update screen" is
 * capped near 1% (H1 counts twice). Phone brand names are left out.
 * Facts match FakeUpdateScreen (os="android"): black screen, a dashed green spinning ring, "Installing system update",
 * a green bar and the percentage; Update time 5–120 min (default 30) and Start at 0–90% (default 10%); holds 3 s at 100% then restarts; Restart;
 * Pause / Resume; Trigger BSOD Prank shows a Windows-style crash screen. In fullscreen a tap brings back the exit button.
 */
function Meter({ label, value }: { label: string; value: number }) {
  return (
    <span className="mr-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      {label}
      <span aria-label={`${value} out of 5`} className="tracking-widest text-foreground/80">
        {'●'.repeat(value)}
        <span className="text-foreground/25">{'●'.repeat(5 - value)}</span>
      </span>
    </span>
  )
}

function Rated({ who, belief, reveal, children }: { who: string; belief: number; reveal: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <strong className="text-foreground">{who}</strong>
      <p className={p}>{children}</p>
      <div className="mt-2">
        <Meter label="Believability" value={belief} />
        <span className="text-xs text-muted-foreground">Reveal by: {reveal}</span>
      </div>
    </div>
  )
}

export function FakeAndroidUpdateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="what-heading" title="Spinner Display">
        <p className={p}>
          The page shows a black screen with a dashed green ring spinning in the middle, the words &quot;Installing system update&quot;, a
          green progress bar and a percentage below it. It copies the look of a real Android system update closely enough to make your
          phone look like it&apos;s updating, yet nothing is downloaded or installed and the device stays exactly as it was.
        </p>
        <p className={p}>
          Because it is just a web page, it works as a quick phone prank on any handset or tablet you can open a browser on. There are no
          permissions, no app store and nothing left behind once you close the tab.
        </p>
        <h3 className={h3}>Looping Percentage</h3>
        <p className={p}>
          The bar starts at the Start at value (10% by default) and creeps up in uneven jumps over the Update time you set. At 100% it
          holds for three seconds, then starts again, so the device looks stuck updating for as long as you like. Real installs also
          stall and leap, which is why the uneven steps feel believable.
        </p>
      </Section>

      <Section wide id="prank-heading" title="Phone Setup">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open this page in the browser on the phone or tablet you want to prank.</li>
          <li>In the settings, set Update time to 60 min or more so the bar crawls.</li>
          <li>Tap Fullscreen, then hand the phone back or leave it face up on the table.</li>
          <li>Reveal the joke before anyone tries to restart the device.</li>
        </ol>
        <p className={p}>
          Turning the brightness down a little and closing other apps first helps the fake update screen look like it belongs there. If
          notifications are likely, switch on do-not-disturb so nothing slides over the progress bar.
        </p>
        <h3 className={h3}>Timer and Pause</h3>
        <ul className={ul}>
          <li>Update time sets how long the bar takes to reach 100%, from 5 to 120 minutes. Start at picks the first number, up to 90%.</li>
          <li>Pause holds the bar on one number so the update seems stuck. Resume starts it again, and Restart goes back to the start.</li>
          <li>
            Trigger BSOD Prank swaps in a blue computer crash screen. It&apos;s Windows-style, so on a phone it works better as a silly twist
            than a convincing one.
          </li>
        </ul>
        <h3 className={h3}>Exit Methods</h3>
        <p className={p}>
          Tap the screen to bring back the exit button, or use your phone&apos;s back gesture. On a computer, press Esc. Either way, the
          fake update ends instantly and the browser tab is all that is left.
        </p>
      </Section>

      <Section wide id="phones-heading" title="Browser Support">
        <p className={p}>
          It runs in any modern mobile browser with nothing to install. On most Android browsers, fullscreen hides the address bar and
          navigation for the most convincing android update screen. On an iPhone, Safari doesn&apos;t allow true fullscreen, so the display
          fills the browser window instead, which still works for a quick laugh.
        </p>
        <p className={p}>
          Tablets are often the best target: they sit on a stand for long stretches, so a system update screen on one looks completely
          normal. It also beats installing prank apps for android, which can ask for permissions you would rather not give.
        </p>
      </Section>

      <Section wide id="scenarios-heading" title="Prank Ratings">
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Rated who="Teen at dinner" belief={5} reveal="dessert">
            Sets a 120 min update time on a parent&apos;s tablet, then taps Pause at 47%. The android update screen sitting still through a whole meal is
            more convincing than any message could be.
          </Rated>
          <Rated who="Friend at a sleepover" belief={4} reveal="2 minutes">
            Borrows a phone &quot;to check something&quot;, opens fullscreen and hands it back. A simple way to prank someone with a fake
            system update without touching their settings.
          </Rated>
          <Rated who="Party host" belief={3} reveal="end of round">
            Runs a phone prank challenge: three guests get devices, one shows the fake update screen, and everyone guesses which is real.
          </Rated>
          <Rated who="Older cousin" belief={4} reveal="5 minutes">
            Leaves the game tablet on &quot;Installing system update&quot; for a younger kid at bedtime, then admits it with a laugh and a
            story instead of a game.
          </Rated>
          <Rated who="Creator filming a reaction video" belief={3} reveal="on camera">
            Update time 5 min from 80%, then Trigger BSOD Prank as the twist when the bar gets close to 100%. Short reaction clips work best with a quick,
            friendly reveal.
          </Rated>
        </div>
        <p className={p}>
          Most phone pranks rely on a fake message or a cracked-glass picture, which people have seen many times. An install screen is
          different: everyone has waited for a real one, so a stalled bar feels plausible straight away. That is why the easiest way to
          make your phone look like it&apos;s updating is also one of the most convincing. Keep the device face up, let the ring spin, and
          let the percentage do the talking.
        </p>
        <p className={p}>
          If you want to prank someone with a fake system update on their own device, ask yourself whether they would laugh at it later.
          A parent waiting for an important call, or anyone using the phone for directions, is the wrong audience.
        </p>
        <p className={p}>
          The best android prank is short. Fake android jokes that drag on stop being funny, so plan to own up well before anyone reaches
          for the power button.
        </p>
      </Section>

      <Section wide id="real-heading" title="Real Updates">
        <p className={p}>
          If your own phone is showing &quot;Installing system update&quot; for real and not moving, give it time: a large android system
          update can sit on one percentage for 20 minutes or more. Keep it on the charger and don&apos;t force a restart unless nothing has
          changed for an hour.
        </p>
        <p className={p}>
          An android update stuck for longer usually recovers after holding the power and volume-down buttons to restart. If it keeps
          failing, a repair shop or the maker&apos;s support line can reinstall the software without touching your photos in most cases.
          A real android update never asks for payment through a pop-up, so close any page that does.
        </p>
      </Section>

      <Section wide id="computer-heading" title="Computer Versions">
        <p className={p}>
          Want a fake software update for a bigger screen? Use the{' '}
          <Link href="/fake-windows-update-screen" className={link}>fake Windows update</Link> on a PC or the{' '}
          <Link href="/fake-mac-update" className={link}>fake Mac update</Link> on a MacBook. Both work as a fake update prank on a laptop or
          desktop, just like this one does on a phone.
        </p>
        <p className={p}>
          Searching for a fake software update android version for phones? This page is it. It is an
          independent simulation and is not affiliated with Google or any phone maker; the fake system update is for harmless fun only.
        </p>
      </Section>
    </div>
  )
}
