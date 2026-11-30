import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Flip Clock Screensaver page (English). The main keyword sits in the H1 only; other headings describe the
 * task. Order follows search demand: flip clock online / full screen (~9.2K + head) → aesthetic, digital, seconds (~4.9K)
 * → study clock (~2.1K) → flip clock timer and stopwatch (~6.4K; answered honestly, the clock shows the time only).
 * Facts match FlipClockScreensaver: Hours, Minutes and Seconds cards, each flipping top-down in about half a second when its
 * value changes; time from the device clock; Theme Dark (default) / Light; 24-Hour Format on by default (off shows 12-hour
 * time with AM/PM in the hours card's top-left corner); More: Show Seconds and Show Date (both on by default; date is weekday,
 * month and day in the device's language). Cards resize with the screen and grow when seconds are hidden. Double-click / F
 * for fullscreen. No wake lock on this tool.
 */
export function FlipClockGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: flip clock online / flipclock online / online flip clock / full screen (~9.2K) */}
      <Section wide id="online-heading" title="Split-Flap Clock Online">
        <p className={p}>
          The flip clock screensaver shows the time on three cards, for hours, minutes and seconds. When a number changes, the top half
          folds down over the old one in about half a second, like a retro bedside clock. It reads the time from your device, so it&apos;s
          always local and needs no setup.
        </p>
        <ul className={ul}>
          <li>Double-click the clock or press F to go full screen. Press Esc to exit.</li>
          <li>The cards resize to fit any screen, from a phone to a TV, and grow bigger when seconds are hidden.</li>
          <li>Run it in a laptop, tablet or smart TV browser with nothing to install.</li>
        </ul>
        <h3 className={h3}>Display Sleep Settings</h3>
        <p className={p}>
          A web page can&apos;t override your device&apos;s sleep settings here, so set the screen timeout to never or the longest option,
          and keep a tablet or phone plugged in if it will run all day.
        </p>
      </Section>

      {/* Cluster: aesthetic flip clock / cute / minimal (~2.9K) + digital flip clock / with seconds / flipping clock (~2K) */}
      <Section wide id="style-heading" title="Aesthetic Clock Themes">
        <Table
          caption="Flip clock screensaver options"
          head={['Option', 'Default', 'What it changes']}
          rows={[
            ['Theme', 'Dark', 'Dark gray cards on near-black, or white cards on light gray'],
            ['24-Hour Format', 'On', 'Off shows 12-hour time, with AM or PM in the corner of the hours card'],
            ['Show Seconds (More)', 'On', 'Adds the third card that flips every second'],
            ['Show Date (More)', 'On', 'Weekday, month and day under the cards, in your device’s language'],
          ]}
        />
        <h3 className={h3}>Minimal Digital Clock</h3>
        <p className={p}>
          Turn off Show Seconds and Show Date to leave two large cards and nothing else. It&apos;s the calmest, most aesthetic setup, and
          the minutes flip only once a minute.
        </p>
      </Section>

      {/* Cluster: study clock / clock for studying / timer clock for study (~2.1K) */}
      <Section wide id="study-heading" title="Study Desk Clock">
        <p className={p}>
          On a second monitor or a tablet beside your books, the flip clock screensaver lets you check the time without picking up your
          phone. Hide the seconds if the flipping card distracts you, and use the Light theme in a bright room.
        </p>
        <p className={p}>
          Want something playful on the spare screen instead? Run the <Link href="/dvd-screensaver" className={link}>DVD screensaver</Link>.
        </p>
      </Section>

      {/* Cluster: flip clock timer / flip timer / stopwatch / countdown (~6.4K) */}
      <Section wide id="timer-heading" title="Timer and Stopwatch">
        <p className={p}>The flip clock screensaver always shows the current time and has no timer mode. To time something, use one of these:</p>
        <ul className={ul}>
          <li>
            <Link href="/countdown-timer" className={link}>Countdown timer</Link>: count down from any length, with presets like 5, 10 and
            25 minutes.
          </li>
          <li>
            <Link href="/stopwatch" className={link}>Stopwatch</Link>: count up and record laps.
          </li>
          <li>
            <Link href="/pomodoro-timer" className={link}>Pomodoro timer</Link>: focus and break sessions for study or work.
          </li>
        </ul>
      </Section>
    </div>
  )
}
