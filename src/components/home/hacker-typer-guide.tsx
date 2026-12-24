import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Hacker Typer page (English H1: Hacker Typer, 110K). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan (Keywords Everywhere, US): main keyword ~3 in body; partials hacker typing (110K), hacker screen / hacking screen
 * (12.1K each), hacker prank (9.9K); semantic fake hacking / fake hacking screen (8.1K / 5.4K), fake hacker (2.9K), hacker code
 * (2.4K), fake code (1.3K). Line phrases: "make it look like you're hacking", "fake hacking screen for pranks".
 * "hacked screen" belongs to the Hacked Screen Prank page and is linked.
 */
export function HackerTyperGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: hacker typer / hacker typing / typing hacker (~110K) */}
      <Section wide id="how-heading" title="Quick Start">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Open the page and press any letter key. There is no need to click first.</li>
          <li>Keep typing. Each key adds more code (4 characters by default), so random typing turns into fast, fluent hacker typing.</li>
          <li>Press Go fullscreen so the hacker screen fills the display.</li>
          <li>Press Clear to start the code again from the top.</li>
        </ol>
        <h3 className={h3}>Access Pop-Ups</h3>
        <p className={p}>
          Press Alt three times in a row for a green ACCESS GRANTED message in the middle of the screen, or Caps Lock three times for a red
          ACCESS DENIED. The Access granted and Access denied buttons in the settings do the same, which is handy on a phone. Press Esc, or
          just keep typing, to close it. Esc also leaves fullscreen.
        </p>
        <p className={p}>The F key doesn&apos;t open fullscreen here, because in Hacker Typer every key types code.</p>
        <h3 className={h3}>Phone Taps</h3>
        <p className={p}>
          Tap the screen again and again, and more code appears with every tap. Turn the phone sideways for longer lines.
        </p>
      </Section>

      {/* Cluster: hacker prank / fake hacking / fake hacking screen / fake hacker (~26K) */}
      <Section wide id="prank-heading" title="Prank Playbook">
        <p className={p}>
          This is a fake hacking screen for pranks, videos and a quick laugh. A good hacker prank takes under a minute to set up and ends
          the moment you close the tab.
        </p>
        <h3 className={h3}>Convincing Setup</h3>
        <ul className={ul}>
          <li>Go fullscreen on a laptop so no browser bar gives the game away.</li>
          <li>Type steadily instead of mashing keys. Calm, even typing is the easiest way to make it look like you&apos;re hacking.</li>
          <li>When someone walks over, press Alt three times and let ACCESS GRANTED do the talking.</li>
        </ul>
        <h3 className={h3}>Harmless Fun</h3>
        <p className={p}>
          Keep the hacker prank short and end it with a laugh. Nothing is really happening: the fake hacker text only appears on your own
          screen, and closing the tab ends it.
        </p>
      </Section>

      {/* Cluster: hacker simulator online / hacker typing simulator / hacking simulator / hacker typer game (~3.7K) */}
      <Section wide id="simulator-heading" title="Simulator, Not Game">
        <p className={p}>
          People often search for a hacker simulator online or a hacker typer game, but this is a hacker typing simulator for the look only.
          There are no levels, scores or puzzles, and you can&apos;t win or lose. It simply makes your keyboard look like a movie hacker
          keyboard at work.
        </p>
      </Section>

      {/* Cluster: hacker screen / hacking screen / green hacker screen / hacker terminal (~25K) */}
      <Section wide id="screen-heading" title="Terminal Options">
        <Table
          caption="Hacker screen options"
          head={['Option', 'What it does']}
          rows={[
            ['Characters per key', '1 to 12 characters for each key press (default 4)'],
            ['Text color', 'Green (the default), amber, cyan, white or any color you pick'],
            ['Access granted and Access denied', 'Show the pop-up without the keyboard shortcut'],
            ['Clear', 'Empties the window and starts the code from the top'],
            ['Go fullscreen', 'Fills the whole display and hides the browser'],
          ]}
        />
        <h3 className={h3}>Color Choices</h3>
        <p className={p}>
          The green hacker screen on black is the classic movie hacking screen. Amber feels like an old hacker terminal, and white or cyan
          reads well on camera. Raise Characters per key for a faster, more frantic scene.
        </p>
      </Section>

      {/* Cluster: hacker code / fake code / fake coding / hacker text (~6K) */}
      <Section wide id="code-heading" title="Behind the Code">
        <p className={p}>
          The hacker code is C-style source written to look like low-level system work: a kernel setup routine, a decryption loop with hex
          keys, and status lines such as &quot;scanning ports ... [ OK ]&quot;. It is fake code that looks real but does nothing. It is
          stored in the page, so nothing runs commands, connects to a network or touches files. When the text reaches the end, it starts
          again from the top.
        </p>
      </Section>

      {/* Who uses it and how: realistic scenarios with question-style headings (replaces the short uses list). */}
      <Section wide id="ideas-heading" title="Who Plays Along">
        <h3 className={h3}>Filming a Short?</h3>
        <p className={p}>
          A student filmmaker needs a hacker code scene for a thriller. They keep the green text, raise Characters per key to 8, go
          fullscreen and type in rhythm while the camera films over their shoulder. Three presses of Alt drop ACCESS GRANTED right on cue.
        </p>
        <h3 className={h3}>Pranking a Sibling?</h3>
        <p className={p}>
          An older sister opens the page on the family laptop and types calmly as her brother walks in, then triggers ACCESS GRANTED. The
          fake hacker moment lasts a minute and ends with a laugh and a closed tab.
        </p>
        <h3 className={h3}>Teaching Cyber Safety?</h3>
        <p className={p}>
          A teacher puts the screen on a projector to show how fake coding in movies looks, then explains what real security work
          involves: updates, strong passwords and careful checks, not frantic typing.
        </p>
        <h3 className={h3}>Streaming Tonight?</h3>
        <p className={p}>
          A streamer keeps a fake hacking screen for pranks or a webcam overlay running behind the camera, with amber text to match the
          channel&apos;s colors and Clear pressed between segments.
        </p>
        <h3 className={h3}>Dressing as a Hacker?</h3>
        <p className={p}>
          For a costume party, a guest carries an open laptop with the code in fullscreen as part of a spy outfit, tapping a key now and
          then to keep it moving.
        </p>
      </Section>

      <Section wide id="more-heading" title="Similar Screens">
        <p className={p}>
          Want a screen that runs by itself so you can make it look like you&apos;re hacking without typing? The{' '}
          <Link href="/hacked-screen" className={link}>hacked screen prank</Link> shows warnings, logs and a countdown, and the{' '}
          <Link href="/matrix-screensaver" className={link}>falling code screensaver</Link> rains green characters down the display.
        </p>
      </Section>
    </div>
  )
}
