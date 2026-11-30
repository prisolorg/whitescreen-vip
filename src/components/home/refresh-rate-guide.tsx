import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Screen Refresh Rate Test page (English). The main keyword sits in the H1 only;
 * other headings describe the task. Order follows demand: refresh rate test / hz test / monitor refresh rate (~70K) →
 * how to check refresh rate on Windows, Mac, phone (~6K) → 60, 120, 144 Hz (~4K) → frame rate / fps test (~3K, linked).
 */
export function RefreshRateGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: refresh rate test / hz test / hz checker / monitor hz test (~45K) */}
      <Section wide id="how-heading" title="How the Hz Measurement Works">
        <p className={p}>
          Browsers draw a new frame once per screen refresh, so timing those frames reveals how fast your display redraws. The refresh rate
          test starts on its own as soon as the page loads, skips the first half second (when frames are often slow), then times the next
          few hundred frames.
        </p>
        <h3 className={h3}>What the Readout Shows</h3>
        <ul className={ul}>
          <li>Your rate in Hz, rounded to the nearest standard value, from 30 Hz up to 480 Hz.</li>
          <li>How long each frame takes in milliseconds, and the share of late frames.</li>
          <li>The lowest and highest rates seen, plus a moving block that looks smoother at higher Hz.</li>
        </ul>
        <h3 className={h3}>Getting an Accurate Reading</h3>
        <ul className={ul}>
          <li>Plug in your laptop and turn off battery saver or low-power mode.</li>
          <li>Close heavy tabs and apps so the browser doesn&apos;t skip frames.</li>
          <li>Keep the window on the screen you want to test. With two monitors, drag it across and press Measure again.</li>
        </ul>
      </Section>

      {/* Cluster: how to check monitor refresh rate / what is my refresh rate / phone refresh rate (~6K) */}
      <Section wide id="check-heading" title="How to Check and Change Your Display’s Hz">
        <p className={p}>The refresh rate test shows what your screen is running at right now. To see or change the setting itself:</p>
        <Table
          caption="Where to find the refresh rate setting"
          head={['Device', 'Where to look']}
          rows={[
            ['Windows 11 / 10', 'Settings → System → Display → Advanced display → Choose a refresh rate'],
            ['Mac', 'System Settings → Displays → Refresh Rate'],
            ['iPhone / iPad', 'Set by the model; high-refresh models switch up to 120 Hz automatically'],
            ['Android', 'Settings → Display → Screen refresh rate (or Motion smoothness)'],
          ]}
        />
        <p className={p}>After you change it, run the refresh rate test again to confirm the new rate is active.</p>
        <h3 className={h3}>Why You Might See 60 Hz on a Faster Screen</h3>
        <ul className={ul}>
          <li>The display is still set to 60 Hz in settings.</li>
          <li>The cable or port can&apos;t carry the higher rate at your resolution. Use the port and cable that came with the monitor.</li>
          <li>A laptop on battery or a phone in power-saving mode lowers the rate to save power.</li>
          <li>Heavy tabs or apps make the browser skip frames. Close them and repeat the refresh rate test.</li>
        </ul>
      </Section>

      {/* Cluster: 120hz refresh rate / 120hz test / 144hz test / high refresh rate (~4K) */}
      <Section wide id="rates-heading" title="Common Rates and Frame Times">
        <Table
          caption="Common refresh rates"
          head={['Rate', 'Time per frame', 'Typical screens']}
          rows={[
            ['60 Hz', '16.7 ms', 'Most office monitors, older laptops and TVs'],
            ['75 Hz', '13.3 ms', 'Budget monitors with a small boost'],
            ['90 Hz', '11.1 ms', 'Many mid-range phones'],
            ['120 Hz', '8.3 ms', 'High-end phones, newer TVs and laptops'],
            ['144 Hz', '6.9 ms', 'Gaming monitors'],
            ['165 Hz', '6.1 ms', 'Gaming monitors and laptops'],
            ['240 Hz', '4.2 ms', 'Esports monitors'],
          ]}
        />
        <h3 className={h3}>Is a Higher Rate Worth It?</h3>
        <p className={p}>
          Going from 60 Hz to 120 Hz or 144 Hz makes scrolling, mouse movement and fast games look clearly smoother. The jump from 144 Hz to
          240 Hz is smaller and matters most in competitive games. For office work and video, 60 Hz is fine.
        </p>
      </Section>

      {/* Cluster: frame rate test / fps test (~3K) */}
      <Section wide id="fps-heading" title="Refresh Rate vs Frame Rate">
        <p className={p}>
          Refresh rate (Hz) is how often your screen redraws; frame rate (FPS) is how many frames your browser or game produces. A game
          running at 200 FPS on a 60 Hz screen still only shows 60 new images a second. To check motion and FPS, run the{' '}
          <Link href="/frame-rate-test" className={link}>FPS test</Link>, and for blur and trails try the{' '}
          <Link href="/monitor-ghosting-test" className={link}>monitor ghosting test</Link>.
        </p>
      </Section>
    </div>
  )
}
