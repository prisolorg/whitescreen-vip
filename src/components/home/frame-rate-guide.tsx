import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Frame Rate Test page (English H1: FPS Test). The main keyword sits in the H1 only; other headings
 * describe the task. Order follows search demand: fps test / fps tester / test fps / fps check (~25K) → frame rate test /
 * framerate (~1.7K) → fps monitor / screen fps test / online (~0.6K) → refresh rate and Hz terms (~1K, linked).
 * Facts match the tool: lanes at 15, 24, 30, 60 FPS and max (red, orange, yellow, green, blue); Speed 120–1,800 px/s
 * (default 600); Pause / Resume; "Your display" reading updated twice a second; double-tap or double-click for fullscreen.
 * No brand names in the games section.
 */
export function FrameRateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fps test / fps tester / test fps / fps check / fps test online (~25K) */}
      <Section wide id="how-heading" title="Five Frame Rates, Side by Side">
        <p className={p}>
          This FPS test moves the same square across five lanes, each updating at a different frame rate, so you can see exactly where
          motion turns from choppy to smooth. It runs in any browser, with nothing to install.
        </p>
        <h3 className={h3}>What the Lanes Show</h3>
        <ul className={ul}>
          <li>15, 24, 30 and 60 FPS lanes move only on their own frames, like a video recorded at that rate.</li>
          <li>The bottom lane moves on every frame your display shows and is labeled with your real maximum.</li>
          <li>&ldquo;Your display&rdquo; under the preview shows that maximum, measured live and updated twice a second.</li>
        </ul>
        <h3 className={h3}>Speed, Pause and Fullscreen</h3>
        <p className={p}>
          Drag Speed from 120 to 1,800 px/s (600 by default). Faster motion makes the gaps between frames easier to see. Press Pause to
          freeze every lane mid-move, and double-tap or double-click the preview for fullscreen.
        </p>
      </Section>

      {/* Cluster: frame rate test / test frame rate / framerate / frames per second test (~1.7K) */}
      <Section wide id="results-heading" title="How Smooth Each Frame Rate Looks">
        <Table
          caption="Common frame rates"
          head={['Frame rate', 'Time per frame', 'Where you see it']}
          rows={[
            ['15 FPS', '66.7 ms', 'Choppy; slow video calls, old webcams'],
            ['24 FPS', '41.7 ms', 'Movies and most streaming shows'],
            ['30 FPS', '33.3 ms', 'TV, online video, many console games'],
            ['60 FPS', '16.7 ms', 'Smooth gaming and sports video'],
            ['120+ FPS', '8.3 ms or less', 'High refresh rate monitors and phones'],
          ]}
        />
        <h3 className={h3}>A Quick 60 Hz Check</h3>
        <p className={p}>
          If the max lane in the FPS test looks no smoother than the 60 FPS lane, your screen is most likely running at 60 Hz, even if it
          supports more.
        </p>
        <h3 className={h3}>Getting a Steady Reading</h3>
        <ul className={ul}>
          <li>Plug in your laptop and turn off battery saver or low-power mode.</li>
          <li>Close heavy tabs and apps so the browser doesn&apos;t drop frames.</li>
          <li>With two monitors, drag the window to the one you want to test and give it a few seconds.</li>
        </ul>
      </Section>

      {/* Cluster: fps monitor / screen fps test / monitor fps test / refresh rate check / monitor hz test (~1.3K) */}
      <Section wide id="hz-heading" title="Frame Rate vs Refresh Rate">
        <p className={p}>
          Frame rate (FPS) is how many frames are drawn each second; refresh rate (Hz) is how often your monitor can show a new one. A screen
          can&apos;t show more FPS than its Hz, so the max lane of the FPS test is capped by your refresh rate.
        </p>
        <p className={p}>
          To measure refresh rate exactly, with frame times and late frames, run the{' '}
          <Link href="/screen-refresh-rate-test" className={link}>refresh rate test</Link>. For trails behind moving objects, try the{' '}
          <Link href="/monitor-ghosting-test" className={link}>monitor ghosting test</Link>.
        </p>
      </Section>

      {/* Cluster: fps check in games (answered: the browser can't see game FPS) */}
      <Section wide id="games-heading" title="Checking FPS Inside Games">
        <p className={p}>
          A browser tool measures the browser, not your games, so this FPS test can&apos;t see inside them. To see in-game frame rates, use
          an on-screen counter:
        </p>
        <ul className={ul}>
          <li>On Windows, press Win + G and open the performance widget in the built-in game overlay.</li>
          <li>Most game launchers have an in-game FPS counter in their settings.</li>
          <li>Graphics driver apps include a performance overlay with FPS and frame times.</li>
          <li>Many games show FPS themselves, usually under display or video settings.</li>
        </ul>
      </Section>
    </div>
  )
}
