import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Radar Screen page (English). The main keyword sits in the H1 only; other headings describe the task.
 * Facts match FakeRadarScreen: Color green / amber / blue; Ping sound (off by default, a short tone when the sweep hits a
 * contact); More: Sweep speed 4–40 rpm (default 12), Contacts 0–24 (default 8), Contact labels (TGT-xx). Four range rings,
 * a crosshair, bearing ticks every 10° with labels every 30°; corner readouts BRG, RNG 40 NM · rpm, the real UTC time and
 * CONTACTS. Contacts drift slowly and fade within one rotation. Double-click or double-tap for fullscreen.
 */
export function FakeRadarScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="look-heading" title="A Rotating Sweep, Range Rings and Fading Blips">
        <p className={p}>
          The fake radar screen recreates a classic circular radar display: four range rings, a crosshair, bearing marks around the edge
          from 000 to 330, and a glowing sweep line with a fading trail. Contacts light up as the beam passes over them, then slowly drift
          and dim. Every contact is made up in your browser, so it shows no real aircraft, ships or weather.
        </p>
        <h3 className={h3}>What the Corner Readouts Mean</h3>
        <Table
          caption="Readouts on the fake radar screen"
          head={['Readout', 'Meaning']}
          rows={[
            ['BRG 090°', 'Bearing: the direction the sweep is pointing right now'],
            ['RNG 40 NM · 12 RPM', 'Range of the outer ring in nautical miles, and the sweep speed'],
            ['14:32:07 UTC', 'The real current time in UTC, ticking live'],
            ['CONTACTS 08', 'How many targets are on the scope'],
          ]}
        />
        <h3 className={h3}>Why the Contacts Fade</h3>
        <p className={p}>
          Older radar tubes used a phosphor coating that kept glowing after the beam passed, then dimmed. Each blip here fades out just
          before the sweep comes round again, copying that afterglow.
        </p>
      </Section>

      <Section wide id="controls-heading" title="Tuning the Display">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Color:</strong> green, amber or blue, each on its own near-black background.
          </li>
          <li>
            <strong className="text-foreground">Ping sound:</strong> a short tone each time the sweep hits a contact. It stays off until you
            turn it on.
          </li>
          <li>
            <strong className="text-foreground">Sweep speed (under More):</strong> 4 to 40 rpm, 12 by default.
          </li>
          <li>
            <strong className="text-foreground">Contacts:</strong> 0 to 24 targets, 8 by default. Set 0 for an empty, waiting scope.
          </li>
          <li>
            <strong className="text-foreground">Contact labels:</strong> show or hide tags like TGT-17 beside each blip.
          </li>
        </ul>
        <h3 className={h3}>Matching the Mood</h3>
        <ul className={ul}>
          <li>Submarine or sonar scene: green, a slow 6–8 rpm and the ping on.</li>
          <li>Busy control room: amber, around 20 rpm and 15 or more contacts with labels.</li>
          <li>Sci-fi bridge: blue, a fast sweep and labels off for a cleaner look.</li>
        </ul>
        <p className={p}>Double-click or double-tap the preview, or press F, to fill the display with the fake radar screen. Press Esc to exit.</p>
      </Section>

      <Section wide id="uses-heading" title="Props, Escape Rooms and Screensavers">
        <h3 className={h3}>Film and Stage Sets</h3>
        <p className={p}>
          Put the fake radar screen on a monitor or TV behind your actors for a control room, submarine or cockpit, with no real equipment
          needed. Turn labels off if the tags would be readable on camera.
        </p>
        <h3 className={h3}>Escape Rooms and Tabletop Games</h3>
        <p className={p}>
          A fake radar screen sweeping in the corner sets the scene for spy, space and military themes. Use the ping as an audio cue, or set 0 contacts until a
          puzzle is solved.
        </p>
        <h3 className={h3}>A Moving Backdrop or Screensaver</h3>
        <p className={p}>
          On a spare monitor at a party, a stream or an idle desk, the slow sweep makes a calm, looping animation.
        </p>
      </Section>

      <Section wide id="more-heading" title="More Screens for Control-Room Scenes">
        <p className={p}>
          Building a whole set? Add the <Link href="/hacker-typer" className={link}>hacker typer</Link> for scrolling code, the{' '}
          <Link href="/hacked-screen" className={link}>hacked screen prank</Link> for flashing alerts, or the{' '}
          <Link href="/no-signal-screen" className={link}>no signal screen</Link> for a monitor that has just lost its feed.
        </p>
      </Section>
    </div>
  )
}
