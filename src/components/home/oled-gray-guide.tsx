import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the OLED Gray Test page (English H1: OLED Grey Uniformity Test, 8.1K; oled test 5.4K, oled gray test 4.4K, gray oled test 3.6K and oled grey test 1.3K as partials). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan (Keywords Everywhere, US): oled uniformity test 6.6K, oled gray test 4.4K, oled screen test / oled display test
 * 2.9K each; semantic gray uniformity (2.4K + 1.9K + 5% grey 1.9K), dirty screen effect (2.9K), oled banding, black crush.
 * Line phrases: "check your OLED for dirty screen effect", "test gray uniformity on your OLED".
 * Facts: seven fields 1/2/3/5/10/15/20% gray plus a 12-step 0–20% ramp; tap or arrow keys to step; double-tap for fullscreen.
 */
export function OledGrayGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Testing Steps">
        <h3 className={h3}>Room Setup</h3>
        <p className={p}>
          Dim the room and set the screen to around 50% brightness. Turn off auto-brightness and any power-saving mode, then double-tap for
          fullscreen so the gray fields cover the whole panel; an OLED test in a bright room hides faint faults. It works as an OLED screen test on phones and an OLED display test on TVs
          and monitors.
        </p>
        <h3 className={h3}>Gray Steps</h3>
        <p className={p}>
          Tap the screen or use the arrow keys to move through seven dark gray fields: 1%, 2%, 3%, 5%, 10%, 15% and 20%. Each one should look
          flat and even from edge to edge. Spend a few seconds on each, because faint patches take a moment to stand out. Unlike a streamed OLED
          test video or a compressed OLED test image, this gray OLED test is drawn by your browser, so any banding you see comes from the panel.
        </p>
        <h3 className={h3}>Ramp Reading</h3>
        <p className={p}>
          The last field, the OLED banding test part of the page, shows 12 steps side by side from 0% (black) up to 20% gray. Each step
          should be just visibly lighter than the one before it. Sudden jumps or color tints point to OLED banding, and first steps that
          merge into black point to black crush.
        </p>
      </Section>

      {/* Cluster: oled uniformity test (6.6K) / gray uniformity test / gray uniformity / 5 grey uniformity test (~6.2K) / dirty screen effect test (~3.4K) */}
      <Section wide id="uniformity-heading" title="Panel Uniformity">
        <p className={p}>
          Every field in this OLED gray test (or OLED grey test, in UK spelling) doubles as an OLED uniformity test: a flat dark gray should look the same in the corners as in
          the middle. Reviewers call this gray uniformity, and dark fields are where OLED panels show it most. Test gray uniformity on your
          OLED here before you judge it on movies or games.
        </p>
        <h3 className={h3}>Dirty Screen Effect</h3>
        <p className={p}>
          Dirty screen effect (DSE) looks like a smudged window over the picture, most visible when a camera pans across sky, ice or a sports
          field. To check your OLED for dirty screen effect, stay on the 5% and 10% fields and move your eyes slowly across the screen. Faint
          blotches or vertical stripes that stay in place are DSE.
        </p>
        <h3 className={h3}>Five Percent Field</h3>
        <p className={p}>
          The 5% field is the classic 5% grey uniformity test and the core of any OLED grey uniformity test. On many panels it is the
          level where unevenness first becomes visible, so give it the most time. Slight darkening at the very edges is common.
        </p>
      </Section>

      <Section wide id="results-heading" title="Fault Guide">
        <Table
          caption="Common faults in an OLED display test"
          head={['What you see', 'What it is', 'Common?']}
          rows={[
            ['Blotchy, cloudy patches on dark gray', 'Mura (uneven panel)', 'Some is normal at 1–5%'],
            ['Smudged patches that stay put as you look around', 'Dirty screen effect', 'Mild DSE is common on large panels'],
            ['Bands or color tints across the ramp', 'OLED banding', 'Varies by panel and picture mode'],
            ['The first ramp steps all look black', 'Black crush', 'Check brightness and picture mode'],
            ['A green or magenta cast on dark gray', 'Near-black tint', 'Varies by panel'],
            ['Thin vertical or horizontal lines', 'Line mura or a driver fault', 'Worth reporting if it shows in normal content'],
          ]}
        />
        <h3 className={h3}>Normal Mura</h3>
        <p className={p}>
          Faint OLED mura on the 1% and 2% fields is common on many panels, and most reviewers accept it in an OLED grey uniformity test. Judge from your normal viewing distance: if you only see it on a
          test field in a dark room, it is usually within normal range. Problems you notice in real movies, games or dark websites matter
          more.
        </p>
        <h3 className={h3}>Misleading Settings</h3>
        <ul className={ul}>
          <li>A low brightness or black-level setting can crush the first ramp steps into black.</li>
          <li>Vivid or dynamic picture modes can add banding and color tints to dark gray.</li>
          <li>Night or blue-light filters tint every gray level warm.</li>
        </ul>
        <p className={p}>Switch to a standard or calibrated picture mode and run the test again before deciding something is wrong.</p>
      </Section>

      {/* Who checks panels and how: realistic scenarios as a table (replaces the timing list). */}
      <Section wide id="when-heading" title="Panel Checkers">
        <Table
          caption="Who uses these gray fields, and how"
          head={['Who', 'Situation', 'What to do']}
          rows={[
            ['New TV buyer', 'A new OLED TV is set up and the return window is still open', 'Run this OLED uniformity test on the 1–5% fields in a dark room and photograph any blotches for the seller'],
            ['Used device buyer', 'Meeting a seller to check a second-hand OLED phone or monitor', 'Open the OLED gray test on the device and step through every level at about 50% brightness'],
            ['Home theater calibrator', 'About to calibrate a new panel', 'Test gray uniformity on your OLED first, because calibration cannot fix an uneven panel'],
            ['PC gamer', 'Dark game scenes look smudged while the camera pans', 'Check the 5% and 10% fields for dirty screen effect, then compare picture modes'],
            ['Tech reviewer', 'Comparing two panels for a video or article', 'Use the same brightness and fields on both, and film the 12-step ramp to show any banding'],
          ]}
        />
        <p className={p}>After a software update, run it again: picture processing changes can affect dark tones.</p>
      </Section>

      {/* Cluster: burn in test / oled burn in test / monitor burn in test (~1.4K, linked) */}
      <Section wide id="burn-heading" title="Burn-In Difference">
        <p className={p}>
          This gray OLED test checks dark tones, not burn-in. Burn-in shows up best on brighter fields such as 50% gray, red and blue:
        </p>
        <ul className={ul}>
          <li>
            For an OLED burn-in check, use the <Link href="/oled-burn-in-test" className={link}>OLED burn-in test</Link>.
          </li>
          <li>
            To check, and try to clear, image retention on any screen, use the{' '}
            <Link href="/screen-burn-in-test" className={link}>screen burn-in test</Link>.
          </li>
        </ul>
      </Section>

      {/* Cluster: grey screen / gray screen (~0.9K, linked) + oled black test (1.6K, mention) */}
      <Section wide id="gray-heading" title="Related Dark Tools">
        <p className={p}>
          Want a plain gray screen test (or grey screen test) with one flat shade instead of levels? Open the <Link href="/gray-screen" className={link}>gray screen</Link>, or the{' '}
          <Link href="/black-screen" className={link}>black screen</Link> for an OLED black test of true black. For color, sharpness and
          gamma beyond this OLED screen test, run the <Link href="/monitor-test" className={link}>screen test</Link>.
        </p>
      </Section>
    </div>
  )
}
