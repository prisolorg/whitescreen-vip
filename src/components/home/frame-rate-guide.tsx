import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Frame Rate Test page (English H1: FPS Test). The main keyword sits in the H1 only; other headings
 * describe the task. Order follows search demand: fps test / fps tester / test fps / fps check (~25K) → frame rate test /
 * framerate (~1.7K) → fps monitor / screen fps test / online (~0.6K) → refresh rate and Hz terms (~1K, linked).
 * Picks (×2 each): 30 vs 60 fps (9.9K), frame skipping test (5.4K), fps comparison (1.6K), 60 vs 120 fps (1.3K), skipped frames.
 * Line phrases (×2): "compare any two frame rates", "one square lights per frame". Mentions once: frame rate comparison,
 * dropped frames, slow shutter, overclocked monitor, 144 FPS.
 * Facts match the tool: Test modes Lanes (default), Compare, Text, Skipping. Compare/Text: Top and Bottom menus with 15, 24, 30,
 * 60, 120, 144 FPS or Max (default 30 vs 60); Skipping: 30 squares, one lit per frame, live Dropped frames count, no Speed.
 * Lanes at 15, 24, 30, 60 FPS and max (red, orange, yellow, green, blue); Speed 120–1,800 px/s
 * (default 600); Pause / Resume; "Your display" reading updated twice a second; Start test or double-tap/double-click for fullscreen.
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
        <p className={p}>Lanes is the test that opens first. Each lane moves the same square:</p>
        <ul className={ul}>
          <li>15, 24, 30 and 60 FPS lanes move only on their own frames, like a video recorded at that rate.</li>
          <li>The bottom lane moves on every frame your display shows and is labeled with your real maximum.</li>
          <li>&ldquo;Your display&rdquo; in the settings shows that maximum, measured live and updated twice a second.</li>
        </ul>
        <h3 className={h3}>Speed, Pause and Fullscreen</h3>
        <p className={p}>
          Drag Speed from 120 to 1,800 px/s (600 by default). Faster motion makes the gaps between frames easier to see. Press Pause to
          freeze every lane mid-move, and tap Start test (or double-click the preview) for fullscreen.
        </p>
      </Section>

      {/* Cluster: fps comparison / 30 vs 60 fps / 60 vs 120 fps / frame skipping test (~18K) */}
      <Section wide id="modes-heading" title="FPS Comparison Modes">
        <p className={p}>
          Pick a test at the top of the settings: Lanes, Compare, Text or Skipping. Lanes is the default; the other three turn the page
          into an fps comparison you set up yourself.
        </p>
        <h3 className={h3}>Compare Two Rates</h3>
        <p className={p}>
          Compare splits the preview into two large panels. Choose Top and Bottom from 15, 24, 30, 60, 120 or 144 FPS, or Max for your
          screen&apos;s full rate, to compare any two frame rates. It starts at 30 vs 60 FPS, the jump most people notice first. On a
          120 Hz phone or monitor, try 60 vs 120 FPS; on a gaming monitor, set Bottom to 144 FPS or Max.
        </p>
        <h3 className={h3}>Scrolling Text Check</h3>
        <p className={p}>
          Text uses the same two panels but scrolls a sentence instead of a square. Judder shows up in text sooner than in shapes, because
          your eyes try to read each word as it moves. If the top line jumps while the bottom one stays readable, you have found the rate
          where scrolling starts to feel smooth.
        </p>
        <h3 className={h3}>Frame Skipping Check</h3>
        <p className={p}>
          Skipping runs a frame skipping test on a grid of 30 squares. One square lights per frame, in order, and the settings count
          dropped frames as they happen.
        </p>
        <ul className={ul}>
          <li>Set your camera to a slow shutter, about 1/10 second, and photograph the screen.</li>
          <li>Every square in the lit run should be equally bright. A gap means skipped frames, even if the counter reads 0.</li>
          <li>Run it again after any refresh rate change, especially on an overclocked monitor.</li>
        </ul>
      </Section>

      {/* Cluster: frame rate test / test frame rate / framerate / frames per second test (~1.7K) */}
      <Section wide id="results-heading" title="How Smooth Each Frame Rate Looks">
        <Table
          caption="Frame rate comparison"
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
          supports more. For a closer fps comparison, switch to Compare and set Top to 60 FPS and Bottom to Max.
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

      {/* Scenarios: who compares frame rates and which mode they use */}
      <Section wide id="scenarios-heading" title="Frame Rate Uses">
        <Table
          caption="Who uses which test"
          head={['Who', 'Test', 'What they look for']}
          rows={[
            ['Gamer tuning settings', 'Compare', 'Whether 60 FPS at higher graphics beats a smoother rate at lower ones'],
            ['Video editor', 'Lanes', 'Why 24 FPS footage looks smooth in films but jerky in fast pans'],
            ['Friends settling a debate', 'Compare', 'Whether anyone can really see past 30 FPS'],
            ['Shopper choosing a display', 'Text', 'How much easier scrolling reads on a 120 Hz or 144 Hz screen'],
            ['Monitor overclocker', 'Skipping', 'That a higher refresh rate isn’t quietly dropping frames'],
          ]}
        />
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
