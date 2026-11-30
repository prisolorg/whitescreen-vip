import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the No Signal Screen page, H1 "TV Color Bars & No Signal Screen" (English). The main keywords sit in the H1
 * only; other headings describe the task. Order follows search demand: tv color bars / tv colour bars / color bar tv /
 * 1080p tv color bars (~1.6K) → no signal tv / tv no signal (~0.4K) → real "no signal" on a TV (troubleshooting).
 * Facts match NoSignalScreen: Style Color bars (SMPTE-style, 67/8/25 rows; top bars at 75% intensity) / Bouncing (black
 * screen, bordered box drifting off the edges; still when reduced motion is on) / Blue input (#0A2FB8); 1 kHz tone, quiet
 * and off by default; More: Message (default NO SIGNAL, up to 24 characters) and Input name (default HDMI 1, up to 16).
 * F or the Fullscreen button for fullscreen (no double-click on this tool).
 */
export function NoSignalGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: no signal tv screen / tv no signal / tv color screen (styles) */}
      <Section wide id="styles-heading" title="Idle TV Styles">
        <Table
          caption="No signal screen styles"
          head={['Style', 'What it shows']}
          rows={[
            ['Color bars', 'TV color bars with a dark NO SIGNAL box in the middle'],
            ['Bouncing', 'A black screen with a bordered NO SIGNAL box that drifts and bounces off the edges, like an idle TV'],
            ['Blue input', 'A plain bright blue screen with the message centered, like many TVs show with nothing plugged in'],
          ]}
        />
        <h3 className={h3}>Custom HDMI Message</h3>
        <p className={p}>
          Open More to replace NO SIGNAL with your own text (up to 24 characters) and set the input line under it (up to 16), such as
          HDMI 2, AV or Component. The no signal screen starts on HDMI 1.
        </p>
        <h3 className={h3}>1 kHz Tone</h3>
        <p className={p}>
          Press 1 kHz tone for the steady beep broadcasters played over test patterns. It starts quiet and stays off until you turn it on.
          Then press F or Fullscreen so the picture fills a TV, monitor or laptop, and Esc to exit.
        </p>
      </Section>

      {/* Cluster: tv color bars / tv colour bars / color bar tv / tv screen color bars / 1080p tv color bars (~1.6K) */}
      <Section wide id="bars-heading" title="SMPTE Bar Pattern">
        <p className={p}>
          TV color bars are the striped test pattern broadcasters used to line up pictures between cameras, tapes and monitors. This page
          draws a SMPTE-style version in three rows:
        </p>
        <ul className={ul}>
          <li>Top, about two thirds of the height: seven bars of gray, yellow, cyan, green, magenta, red and blue, at 75% brightness like the original pattern.</li>
          <li>Middle, a thin strip: blue, magenta, cyan and gray, the top colors in reverse order, alternating with black.</li>
          <li>Bottom: dark blue, white, purple and black blocks.</li>
        </ul>
        <p className={p}>
          The TV color bars stretch to any screen, including 1080p and 4K TVs. They&apos;re for the look, not calibration; to check how
          your display shows color, use the <Link href="/screen-color-test" className={link}>screen color test</Link>.
        </p>
      </Section>

      {/* Cluster: no signal tv (prank and prop uses) */}
      <Section wide id="uses-heading" title="TV Prank Props">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Prank:</strong> put the Blue input style on a TV in fullscreen and watch someone check
            every cable.
          </li>
          <li>
            <strong className="text-foreground">Film and photo props:</strong> TV color bars make a believable set in the background with no
            real broadcast.
          </li>
          <li>
            <strong className="text-foreground">Streams and events:</strong> type BE RIGHT BACK as the message for a break screen.
          </li>
        </ul>
        <p className={p}>
          More screen pranks: the <Link href="/hacked-screen" className={link}>hacked screen prank</Link> and the{' '}
          <Link href="/fake-windows-10-update" className={link}>fake Windows update screen</Link>.
        </p>
      </Section>

      {/* Cluster: no signal tv / tv no signal (troubleshooting a real one) */}
      <Section wide id="fix-heading" title="No Signal Fixes">
        <p className={p}>A real no signal screen means the TV is on but receives nothing from the selected input. Work through these:</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Press Input or Source on the remote and pick the port your device is plugged into.</li>
          <li>Check that the device (console, laptop, cable box) is on and not asleep.</li>
          <li>Unplug the HDMI cable at both ends and plug it back in, or try another port or cable.</li>
          <li>Restart the TV and the device.</li>
        </ol>
      </Section>
    </div>
  )
}
