import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Hacker Typer page (English). The main keyword sits in the H1 only;
 * other headings use the related searches in plain words, in order of demand: how to use (~185K) →
 * fake hacking prank (~95K) → simulator or game (~45K) → screen settings (~22K) → hacker code (~10K).
 * "hacked screen" (~1.5K) belongs to the Hacked Screen Prank page and is linked.
 */
export function HackerTyperGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: hacker typer / hackertyper / hacker typing / hack typer (~185K) */}
      <Section wide id="how-heading" title="How to Start Typing Code">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Click the black terminal so it can take your typing.</li>
          <li>Type anything. Each key adds more code (4 characters by default), so random typing looks fast and fluent.</li>
          <li>Press the Fullscreen button so the terminal fills the display.</li>
          <li>Press Clear to start the code again from the top.</li>
        </ol>
        <h3 className={h3}>Shortcuts for Access Granted and Access Denied</h3>
        <p className={p}>
          Press Alt three times in a row for a green ACCESS GRANTED message in the middle of the screen, or Caps Lock three times for a red
          ACCESS DENIED. Press Esc, or just keep typing, to close it. Esc also leaves fullscreen.
        </p>
        <p className={p}>
          The F key doesn&apos;t open fullscreen here, because in Hacker Typer every key types code.
        </p>
        <h3 className={h3}>Using It on a Phone or Tablet</h3>
        <p className={p}>
          Tap the terminal again and again, and more code appears with every tap. Turn the phone sideways for longer lines.
        </p>
      </Section>

      {/* Cluster: fake hacking / hacking prank / hacker prank / fake hacker (~95K) */}
      <Section wide id="prank-heading" title="Pulling Off a Fake Hacking Prank">
        <h3 className={h3}>Make It Look Convincing</h3>
        <ul className={ul}>
          <li>Go fullscreen on a laptop so no browser bar gives the game away.</li>
          <li>Type steadily instead of mashing keys. Calm, even typing looks more like real work.</li>
          <li>When someone walks over, press Alt three times and let ACCESS GRANTED do the talking.</li>
        </ul>
        <h3 className={h3}>Keep It Harmless</h3>
        <p className={p}>
          Keep the joke short and end it with a laugh. Nothing is really happening: the text only appears on your own screen, and closing
          the tab ends it.
        </p>
      </Section>

      {/* Cluster: hacker simulator / hacking simulator / hacking game / hacker game (~45K) */}
      <Section wide id="simulator-heading" title="Simulator or Game? What to Expect">
        <p className={p}>
          It is a simulator for the look, not a game. There are no levels, scores or puzzles, and you can&apos;t win or lose. It simply makes
          your typing look like a movie hacker at work, which is why people use it for pranks, videos and a quick laugh.
        </p>
      </Section>

      {/* Cluster: hacking screen / hacker screen / green hacker screen (~22K) */}
      <Section wide id="screen-heading" title="Customizing the Terminal">
        <Table
          caption="Hacker Typer options"
          head={['Option', 'What it does']}
          rows={[
            ['Characters per key (More)', '1 to 12 characters for each key press (default 4)'],
            ['Text color (More)', 'Any color; the default is classic terminal green'],
            ['Clear', 'Empties the terminal and starts the code from the top'],
            ['Fullscreen', 'Fills the whole display and hides the browser'],
          ]}
        />
        <h3 className={h3}>Green, Amber or Any Color You Like</h3>
        <p className={p}>
          Green on black is the classic movie look. Amber feels like an old computer terminal, and white or cyan reads well on camera. Raise
          Characters per key for a faster, more frantic scene.
        </p>
      </Section>

      {/* Cluster: hacker code / fake coding / coding screen / hacker text (~10K) */}
      <Section wide id="code-heading" title="What the On-Screen Code Really Is">
        <p className={p}>
          The code is C-style source written to look like low-level system work: a kernel setup routine, a decryption loop with hex keys,
          and status lines such as &quot;scanning ports ... [ OK ]&quot;. It looks real but does nothing. It is stored in the page, so Hacker
          Typer runs no commands, connects to no network and touches no files. When the text reaches the end, it starts again from the top.
        </p>
      </Section>

      <Section wide id="ideas-heading" title="Ideas Beyond Pranks">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Videos and short films:</strong> a believable computer screen for a hacker scene, with no
            real system on display.
          </li>
          <li>
            <strong className="text-foreground">Costumes and parties:</strong> a laptop prop for a hacker or spy costume.
          </li>
          <li>
            <strong className="text-foreground">Classroom talks:</strong> show how movie hacking differs from real security work.
          </li>
          <li>
            <strong className="text-foreground">Stream backgrounds:</strong> a moving terminal behind a webcam overlay.
          </li>
        </ul>
      </Section>

      <Section wide id="more-heading" title="Other Fake Hacking Screens">
        <p className={p}>
          Want a screen that runs by itself? The <Link href="/hacked-screen" className={link}>hacked screen prank</Link> shows warnings, logs
          and a countdown, and the <Link href="/matrix-screensaver" className={link}>falling code screensaver</Link> rains green characters
          down the display.
        </p>
      </Section>
    </div>
  )
}
