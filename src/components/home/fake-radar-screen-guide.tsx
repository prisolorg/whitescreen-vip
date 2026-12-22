import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Fake Radar Screen page (English). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan: main keyword once (glance answer); partial matches radar screen / fake radar / radar display; semantic
 * variants radar sweep / range rings / blips; long-tail "radar screen for escape rooms".
 * Facts match FakeRadarScreen: Color green / amber / blue; Ping sound (off by default, a short tone when the sweep hits a
 * contact); settings card: Sweep speed 4–40 rpm (default 12), Contacts 0–24 (default 8), Contact labels (TGT-xx, on by default).
 * Four evenly spaced range rings (outer ring 40 NM, so 10 NM apart), a crosshair, bearing ticks every 10° with labels every
 * 30°; corner readouts BRG, RNG 40 NM · rpm, the real UTC time and CONTACTS. Contacts drift slowly and fade within one
 * rotation. Go fullscreen in the card, or double-click or double-tap the scope. No wake lock, so the device's screen timeout still applies.
 */
export function FakeRadarScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="look-heading" title="Sweep and Blips">
        <p className={p}>
          This radar display recreates the classic round scope: four range rings, a crosshair, bearing marks around the edge from 000 to
          330, and a glowing radar sweep with a fading trail. Blips light up as the beam passes over them, then slowly drift and dim.
          Every contact is made up in your browser, so it shows no real aircraft, ships or weather.
        </p>
        <h3 className={h3}>Corner Readouts</h3>
        <Table
          caption="Readouts on the radar display"
          head={['Readout', 'Meaning']}
          rows={[
            ['BRG 090°', 'Bearing: the direction the sweep is pointing right now'],
            ['RNG 40 NM · 12 RPM', 'Range of the outer ring in nautical miles (the range rings sit 10 NM apart), and the sweep speed'],
            ['14:32:07 UTC', 'The real current time in UTC, ticking live'],
            ['CONTACTS 08', 'How many targets are on the scope'],
          ]}
        />
        <h3 className={h3}>Phosphor Afterglow</h3>
        <p className={p}>
          Older radar tubes used a phosphor coating that kept glowing after the beam passed, then dimmed. Each blip here fades out just
          before the sweep comes round again, copying that afterglow.
        </p>
      </Section>

      <Section wide id="controls-heading" title="Scope Controls">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Color:</strong> green, amber or blue, each on its own near-black background.
          </li>
          <li>
            <strong className="text-foreground">Ping sound:</strong> a short tone each time the radar sweep hits a contact. It stays off
            until you turn it on.
          </li>
          <li>
            <strong className="text-foreground">Sweep speed:</strong> 4 to 40 rpm, 12 by default.
          </li>
          <li>
            <strong className="text-foreground">Contacts:</strong> 0 to 24 targets, 8 by default. Set 0 for an empty, waiting scope.
          </li>
          <li>
            <strong className="text-foreground">Contact labels:</strong> show or hide tags like TGT-17 beside each blip.
          </li>
        </ul>
        <h3 className={h3}>Scene Presets</h3>
        <ul className={ul}>
          <li>Submarine or sonar scene: green, a slow 6–8 rpm and the ping on.</li>
          <li>Busy control room: amber, around 20 rpm and 15 or more contacts with labels.</li>
          <li>Sci-fi bridge: blue, a fast sweep and labels off for a cleaner look.</li>
        </ul>
        <p className={p}>Double-click or double-tap the preview, or press F, to fill the screen. Press Esc to exit.</p>
      </Section>

      {/* Practical uses: one H2, one H3 per group of related uses (same pattern as the homepage). */}
      <Section wide id="uses-heading" title="Practical Uses">
        <h3 className={h3}>Film and Stage</h3>
        <p className={p}>
          Indie filmmakers, student crews and theater groups can put the radar screen on a monitor or TV behind the actors to dress a
          control room, submarine or cockpit, with no real equipment and no rental bill. Pick the color that matches your lighting, turn
          labels off if the tags would be readable on camera, and shoot the display straight on to avoid glare.
        </p>
        <h3 className={h3}>Escape Room Puzzles</h3>
        <p className={p}>
          Owners and game masters who need a radar screen for escape rooms can run it on a cheap tablet or spare monitor in a spy, space
          or military theme. Start with 0 contacts so the scope looks quiet, then raise the count or switch on the ping when players
          solve a clue, which turns the fake radar into a live reward.
        </p>
        <h3 className={h3}>Tabletop and LARP</h3>
        <p className={p}>
          Game masters running sci-fi or naval campaigns can keep the scope on a screen beside the table. Add contacts as enemy ships
          close in and let the ping build tension before a fight. Live-action role players use the same setup for a starship bridge.
        </p>
        <h3 className={h3}>Classroom Demos</h3>
        <p className={p}>
          Science and geography teachers can use the radar display to explain how radar works without real hardware. Slow the sweep to
          4 rpm, keep labels on, and walk students through bearing, range in nautical miles and why each blip fades between passes.
        </p>
        <h3 className={h3}>Streams and Videos</h3>
        <p className={p}>
          Streamers and video creators can capture the window as an animated backdrop, an intro clip or a starting-soon scene for
          aviation, naval or sci-fi content. Blue with labels off keeps it clean behind a face cam.
        </p>
        <h3 className={h3}>Themed Parties</h3>
        <p className={p}>
          Hosts of sci-fi parties, Halloween events and haunted houses can loop the scope on a TV for instant atmosphere. Green with the
          ping on reads as &ldquo;something is coming&rdquo; to guests walking past.
        </p>
        <h3 className={h3}>Ambient Desk Display</h3>
        <p className={p}>
          Aviation and naval fans often keep a slow radar sweep on a second monitor as moving decor. The page does not stop your screen
          from sleeping, so set a longer screen timeout on the device while it runs.
        </p>
      </Section>

      <Section wide id="audience-heading" title="Who It Helps">
        <Table
          caption="Who the radar screen helps and how"
          head={['Who', 'How it helps', 'Try these settings']}
          rows={[
            ['Filmmakers and theater crews', 'A believable prop monitor in seconds, on any screen you already own', 'Labels off, color to match the set'],
            ['Escape room owners', 'A radar screen for escape rooms that can change when a puzzle is solved', '0 contacts at start, ping on later'],
            ['Game masters', 'Shows players ships closing in, with sound for tension', 'Amber, 10–15 contacts, ping on'],
            ['Teachers', 'Explains bearing, range and the sweep without real hardware', 'Green, 4 rpm, labels on'],
            ['Streamers and creators', 'A moving backdrop or intro scene with no video editing', 'Blue, fast sweep, labels off'],
            ['Event hosts', 'Instant sci-fi or spooky atmosphere on a TV', 'Green, slow sweep, ping on'],
          ]}
        />
      </Section>

      <Section wide id="more-heading" title="Control-Room Extras">
        <p className={p}>
          Building a whole set? Add the <Link href="/hacker-typer" className={link}>hacker typer</Link> for scrolling code, the{' '}
          <Link href="/hacked-screen" className={link}>hacked screen prank</Link> for flashing alerts, or the{' '}
          <Link href="/no-signal-screen" className={link}>no signal screen</Link> for a monitor that has just lost its feed.
        </p>
      </Section>
    </div>
  )
}
