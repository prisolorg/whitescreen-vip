import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the No Signal Screen page, H1 "No Signal Screen" (English; "TV Color Bars" sits in the meta title). Headings are
 * 2–3 words on related terms, without the H1. Keyword plan (Keywords Everywhere, US): no signal screen (1.9K) and tv color bars (1.6K) ~3 each
 * in body; partials color bars (9.9K), no signal tv (590), hdmi no signal (1K); semantic smpte color bars (2.4K), tv test pattern
 * (1.9K), monitor no signal (1.9K); mentions tv no signal, blue screen no signal, tv colour bars, color bar tv,
 * test card, tv test screen, tv off air screen. Line phrases: "show color bars on any TV", "make a TV look disconnected". "no signal" and "color bars" stay under 1% in total.
 * Facts match NoSignalScreen: Style Color bars (SMPTE-style, 67/8/25 rows; top bars at 75% intensity) / Bouncing (black
 * screen, bordered box drifting off the edges; still when reduced motion is on) / Blue input (#0A2FB8); 1 kHz tone, quiet
 * and off by default; settings card: Message (default NO SIGNAL, up to 24 characters) and Input name (default HDMI 1, up to 16).
 * F or Go fullscreen for fullscreen (no double-click on this tool).
 */
export function NoSignalGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: no signal screen / no signal tv / blue screen no signal (styles) */}
      <Section wide id="styles-heading" title="Display Modes">
        <Table
          caption="Screen styles"
          head={['Style', 'What it shows']}
          rows={[
            ['Color bars', 'TV color bars with a dark message box in the middle'],
            ['Bouncing', 'A black screen with a bordered message box that drifts and bounces off the edges, like an idle no signal TV'],
            ['Blue input', 'A plain bright blue background with the message centered: the blue screen no signal look many TVs show with nothing plugged in'],
          ]}
        />
        <h3 className={h3}>Message Editor</h3>
        <p className={p}>
          In the settings, replace the default text with your own (up to 24 characters) and set the input line under it (up to 16), such as
          HDMI 2, AV or Component. The no signal screen starts on HDMI 1, and setting it to HDMI 2 is an easy way to make a TV look disconnected from the console. Short words in capitals read best from across a room and match the look most TVs use.
        </p>
        <h3 className={h3}>Test Tone</h3>
        <p className={p}>
          Turn on 1 kHz tone for the steady beep broadcasters played over test patterns. It starts quiet and stays off until you turn it on; set the loudness with the TV or laptop volume.
          Then press F or Go fullscreen so the picture fills a TV, monitor or laptop, and Esc to exit.
        </p>
      </Section>

      {/* Cluster: color bars / smpte color bars / smpte bars / tv test pattern / test card / tv color bars (~18K) */}
      <Section wide id="bars-heading" title="Bar Layout">
        <p className={p}>
          TV color bars (TV colour bars in British spelling), also known as a TV test pattern or test card, were how broadcasters lined up pictures between cameras, tapes and
          monitors. Video engineers still use bars like these to test a video chain, because each block has a known color and brightness. This page draws a version of SMPTE color bars in three rows:
        </p>
        <ul className={ul}>
          <li>Top, about two thirds of the height: seven bars of gray, yellow, cyan, green, magenta, red and blue, at 75% brightness like the original pattern.</li>
          <li>Middle, a thin strip: blue, magenta, cyan and gray, the top colors in reverse order, alternating with black.</li>
          <li>Bottom: dark blue, white, purple and black blocks.</li>
        </ul>
        <p className={p}>
          The pattern stretches to fit, so you can show color bars on any TV, including 1080p and 4K sets. It&apos;s for the look, not calibration; to check how your
          display shows color, use the <Link href="/screen-color-test" className={link}>screen color test</Link>.
        </p>
      </Section>

      {/* Who uses it and how: realistic scenarios as bullets with the exact settings. */}
      <Section wide id="uses-heading" title="Signal Situations">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Indie film crews:</strong> a short film needs a dead TV in a motel room. The crew picks
            the bar style, types AV as the input and films it on a cheap flat screen, so the TV test pattern gives a believable color bar TV look
            without a real broadcast.
          </li>
          <li>
            <strong className="text-foreground">Streamers:</strong> between segments, a streamer types BE RIGHT BACK as the message and
            switches to Bouncing, so viewers see a moving break screen instead of a frozen camera, with the 1 kHz tone on low so they know the stream is still live.
          </li>
          <li>
            <strong className="text-foreground">Family pranksters:</strong> before movie night, someone puts Blue input in fullscreen on
            the living-room TV to make a TV look disconnected, then watches a parent check every cable before spotting the browser tab.
          </li>
          <li>
            <strong className="text-foreground">Retro party hosts:</strong> an 80s-themed party loops the striped pattern with the 1 kHz
            tone on low, as a TV off air screen or TV test screen in the corner.
          </li>
          <li>
            <strong className="text-foreground">Shops and cafes:</strong> a spare display shows the no signal TV look on purpose as retro
            decor, with the input line set to CH 03.
          </li>
        </ul>
        <p className={p}>
          More screen pranks: the <Link href="/hacked-screen" className={link}>hacked screen prank</Link> and the{' '}
          <Link href="/fake-windows-update-screen" className={link}>fake Windows update screen</Link>.
        </p>
      </Section>

      {/* Cluster: input names (HDMI / AV / Component / DisplayPort / VGA) + no signal tv screen vs monitor no signal */}
      <Section wide id="inputs-heading" title="Input Names">
        <Table
          caption="Input names you can type in the settings"
          head={['Input', 'What it is', 'Good for']}
          rows={[
            ['HDMI 1, HDMI 2', 'The digital port most TVs, consoles and laptops use', 'The most believable HDMI no signal look'],
            ['AV', 'The yellow, red and white plugs on older TVs and VCRs', 'Retro rooms and 80s or 90s props'],
            ['Component', 'Red, green and blue video plugs from the DVD era', 'Older home theater setups'],
            ['DisplayPort', 'The port many PC monitors and graphics cards use', 'A monitor prank or office prop'],
            ['VGA', 'The blue 15-pin plug on older PCs and projectors', 'Classroom or old-office scenes'],
          ]}
        />
        <p className={p}>Type any of these into the Input name box in the settings. It holds up to 16 characters, so CH 03 or USB-C fits too.</p>
        <h3 className={h3}>TV vs Monitor</h3>
        <p className={p}>
          A TV usually fills the display with a blue or black background and the input name, which is what the Blue input
          and Bouncing styles copy. A monitor no signal message is often a small box that shows for a few seconds before the screen goes
          to sleep, so for a monitor prop, the Bouncing style looks closest. Projectors often show their own logo or a plain blue field instead.
        </p>
      </Section>

      {/* Cluster: hdmi no signal / monitor no signal / tv no signal (troubleshooting a real one, ~4.5K) */}
      <Section wide id="fix-heading" title="Input Troubleshooting">
        <p className={p}>A real HDMI no signal message means the TV is on but receives nothing from the selected input. Most TV no signal problems clear with these steps:</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Press Input or Source on the remote and pick the port your device is plugged into.</li>
          <li>Check that the device (console, laptop, cable box) is on and not asleep.</li>
          <li>Unplug the HDMI cable at both ends and plug it back in, or try another port or cable.</li>
          <li>Restart the TV and the device.</li>
          <li>Plug a different device into the same port to see whether the problem is the TV or the source.</li>
        </ol>
        <h3 className={h3}>Monitor Checks</h3>
        <p className={p}>
          For a monitor no signal problem on a desktop PC, make sure the cable goes into the graphics card rather than the motherboard
          port, wake the PC with a key press, and pick the right input in the monitor&apos;s menu. If the message stays,
          try another cable or another screen. On a laptop plugged into a TV, use the display-switch shortcut or the display settings to send the picture to the TV.
        </p>
      </Section>
    </div>
  )
}
