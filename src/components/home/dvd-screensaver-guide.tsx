import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the DVD Screensaver page (English). The main keyword sits in the H1 only;
 * other headings follow search demand in plain words: bouncing logo → corner hits → search easter egg →
 * TV, stream and second monitor → clip / GIF and logo → history.
 */
export function DvdScreensaverGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: dvd bouncing logo / bouncing dvd logo (~5.4K) */}
      <Section wide id="bounce-heading" title="How the Bouncing Logo Works">
        <p className={p}>
          The DVD screensaver is the bouncing logo that DVD players showed when nobody pressed a button for a while. The logo drifts
          diagonally at a steady speed and bounces off every edge of the screen, just like the original.
        </p>
        <h3 className={h3}>Ten Colors, a New One on Every Wall Hit</h3>
        <p className={p}>
          Each time the logo touches an edge it switches to a new color from a set of ten, including red, orange, yellow, green, teal, blue,
          purple, pink and white. It never picks the same color twice in a row.
        </p>
        <h3 className={h3}>Speed, Logo Size and Pause Controls</h3>
        <ul className={ul}>
          <li>Double-tap the screen or press F to run it fullscreen.</li>
          <li>Set Speed and Logo Size in the settings, each on a scale from 1 to 10.</li>
          <li>Use the Pause button in the corner of the screen to freeze the logo mid-flight, and press it again to carry on.</li>
          <li>The Bounces and Corner hits counters track every bounce and every exact corner hit.</li>
        </ul>
      </Section>

      {/* Cluster: dvd logo hits corner / dvd corner (~270) + dvd game / simulator (~600) */}
      <Section wide id="corner-heading" title="Can the Logo Really Hit the Corner?">
        <p className={p}>
          Yes. A corner hit happens when the logo reaches a side and the top or bottom at the same moment. When it does, &quot;Corner
          hit!&quot; flashes on screen and the corner counter goes up by one.
        </p>
        <h3 className={h3}>Why Some Screens Get More Corner Hits</h3>
        <p className={p}>
          The logo&apos;s path depends on the shape of the screen, the logo size and where it starts. On some screen sizes the path lines up
          with a corner often; on others it can take a long time. Change the logo size or resize the window to get a fresh path.
        </p>
        <h3 className={h3}>Turn It Into a Corner-Guessing Game</h3>
        <p className={p}>
          Put the DVD screensaver on a big screen and let everyone guess when the next corner hit will land. Whoever is closest wins, and the counter settles
          any argument.
        </p>
      </Section>

      {/* Cluster: google dvd screensaver / dvd screensaver easter egg (~4.7K) */}
      <Section wide id="google-heading" title="The Bouncing Logo Search Easter Egg">
        <p className={p}>
          Searching for the DVD screensaver on Google has at times turned the search logo into a bouncing, color-changing logo on the
          results page. Easter eggs like this come and go, and they never run fullscreen.
        </p>
        <p className={p}>
          This page gives you the same effect any time, in any browser, with fullscreen, a corner counter and speed and size controls.
        </p>
      </Section>

      {/* Cluster: dvd screen / dvd player screen / dvd background (~1.6K) */}
      <Section wide id="tv-heading" title="Where to Run It: TV, Stream or Second Monitor">
        <Table
          caption="Where to use the bouncing logo"
          head={['Use', 'How']}
          rows={[
            ['Smart TV', "Open this page in the TV's browser, or cast a browser tab, then go fullscreen"],
            ['Stream break or BRB screen', 'Add this browser window as a window capture in your streaming software while you step away'],
            ['Second monitor', 'Drag the window to the idle screen and go fullscreen'],
            ['Party, waiting room or office', 'Leave it running on a spare display for a bit of nostalgia'],
          ]}
        />
      </Section>

      {/* Cluster: dvd screensaver gif / dvd gif (~1.6K) + dvd logo / png (~5.4K, answered honestly) */}
      <Section wide id="logo-heading" title="Recording a Clip or GIF">
        <p className={p}>
          Run the DVD screensaver fullscreen and record your screen with the recorder built into your computer or phone, then turn the clip into a GIF with
          any converter. Keep recording until a corner hit for the most satisfying loop.
        </p>
        <h3 className={h3}>About the Logo Design</h3>
        <p className={p}>
          The logo here is drawn live in your browser: a bold &quot;DVD&quot; over a disc with &quot;VIDEO&quot; cut out, recolored on every
          bounce. The official DVD Video logo is a trademark of the DVD Format/Logo Licensing Corporation, so it isn&apos;t offered as a PNG
          download.
        </p>
      </Section>

      <Section wide id="history-heading" title="Why DVD Players Had a Bouncing Logo">
        <p className={p}>
          Older TVs, especially CRT and plasma sets, could keep a faint ghost of an image that stayed still for too long. A moving logo kept
          the picture changing while a paused or idle player waited, so no part of the screen stayed lit the same way. Years later, waiting
          for the logo to land exactly in a corner became a popular joke and meme.
        </p>
        <p className={p}>
          For more idle screens, try the <Link href="/flip-clock-screensaver" className={link}>flip clock screensaver</Link> or the{' '}
          <Link href="/matrix-screensaver" className={link}>falling code screensaver</Link>.
        </p>
      </Section>
    </div>
  )
}
