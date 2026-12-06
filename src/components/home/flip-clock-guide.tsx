import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Flip Clock Screensaver page (English). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan: main keyword in the glance answer and the Windows/Mac FAQ; partials flip clock online / flip clock with
 * seconds / clock screensaver ×2; semantic desk clock / aesthetic clock / fullscreen clock ×2; line phrases "turn a tablet
 * into a desk clock" and "keep the time visible while you study" ×2. "flip clock" is capped near 1% (H1 counts twice).
 * No product names.
 * Facts match FlipClockScreensaver: Hours, Minutes and Seconds cards, each flipping top-down in about half a second when its
 * value changes; time from the device clock; Theme Dark (default) / Light; 24-Hour Format on by default (off shows 12-hour
 * time with AM/PM in the hours card's top-left corner); More: Show Seconds and Show Date (both on by default; date is weekday,
 * month and day in the device's language). Cards resize with the screen and grow when seconds are hidden. Double-click / F
 * for fullscreen. No wake lock on this tool.
 */
const personas = ['Student', 'Remote worker', 'Nightstand', 'Café owner', 'Podcaster']

export function FlipClockGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="online-heading" title="Card Mechanics">
        <p className={p}>
          The time sits on three cards, for hours, minutes and seconds. When a number changes, the top half folds down over the old one in
          about half a second, the same motion as a retro flip clock on a bedside table. It reads the time from your device, so it&apos;s
          always local and needs no setup, account or app.
        </p>
        <ul className={ul}>
          <li>Double-click the clock or press F to go full screen. Press Esc to exit.</li>
          <li>The cards resize to fit any screen, from a phone to a TV, and grow bigger when seconds are hidden.</li>
          <li>Run it as a flip clock online in a laptop, tablet or smart TV browser with nothing to install.</li>
        </ul>
        <p className={p}>
          Unlike a plain clock online that shows small digits in a corner, this one fills the display, so it works as a big clock online
          you can read from the sofa or across an office. The flipping cards borrow the look of a mechanical split flap clock, but every
          card is drawn by the browser, so there are no moving parts to wear out or tick.
        </p>
        <h3 className={h3}>Screen Timeout</h3>
        <p className={p}>
          A web page can&apos;t override your device&apos;s sleep settings here, so set the screen timeout to never or the longest option,
          and keep a tablet or phone plugged in if it will run all day. On a laptop, turning off the lock screen while it is plugged in does
          the same job.
        </p>
      </Section>

      <Section wide id="style-heading" title="Look Options">
        <Table
          caption="Clock options"
          head={['Option', 'Default', 'What it changes']}
          rows={[
            ['Theme', 'Dark', 'Dark gray cards on near-black, or white cards on light gray'],
            ['24-Hour Format', 'On', 'Off shows 12-hour time, with AM or PM in the corner of the hours card'],
            ['Show Seconds (More)', 'On', 'Adds the third card that flips every second'],
            ['Show Date (More)', 'On', 'Weekday, month and day under the cards, in your device’s language'],
          ]}
        />
        <p className={p}>
          Leaving Show Seconds on gives a flip clock with seconds that moves constantly, which helps when you need to time short tasks or
          start a call exactly on the minute. The Dark theme suits evenings and OLED screens; Light reads better in a sunny room. For an aesthetic clock on a shelf or a TV stand, try Light with the date on.
        </p>
        <h3 className={h3}>Minimal Setup</h3>
        <p className={p}>
          Turn off Show Seconds and Show Date to leave two large cards and nothing else. It&apos;s the calmest, most aesthetic clock setup,
          and the minutes flip only once a minute. Fans of a minimalist clock often pair it with the Dark theme on a TV, where the gray
          cards almost disappear into the room.
        </p>
        <p className={p}>
          This aesthetic flip clock look is also popular on study and desk-setup videos, since two flipping cards on a dark screen read as
          tidy and calm on camera. Compared with a digital flip clock bought for a shelf, it costs nothing and changes theme in one click.
        </p>
      </Section>

      <Section wide id="scenarios-heading" title="Setups Compared">
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm text-muted-foreground sm:text-[15px]">
            <caption className="sr-only">Clock settings by user</caption>
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-medium text-foreground">Setting</th>
                {personas.map((n) => (
                  <th key={n} className="py-2 pr-3 font-medium text-foreground">{n}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Device', 'Tablet', 'Phone behind webcam', 'Old phone', 'Counter TV', 'Second monitor'],
                ['Theme', 'Light', 'Dark', 'Dark', 'Light', 'Dark'],
                ['24-hour', 'Off', 'On', 'Off', 'Off', 'On'],
                ['Seconds', 'Off', 'On', 'Off', 'Off', 'On'],
                ['Date', 'On', 'Off', 'On', 'On', 'Off'],
              ].map(([label, ...vals]) => (
                <tr key={label} className="border-b border-border/60">
                  <th className="py-2 pr-3 font-medium text-foreground">{label}</th>
                  {vals.map((v, i) => (
                    <td key={i} className="py-2 pr-3">{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Student:</strong> uses it to turn a tablet into a desk clock beside their books. A quiet
            study clock with no seconds is the simplest way to keep the time visible while you study, with no phone in reach.
          </li>
          <li>
            <strong className="text-foreground">Remote worker:</strong> props a phone behind the webcam so the seconds card shows exactly
            when a meeting should start, without looking away from the camera.
          </li>
          <li>
            <strong className="text-foreground">Nightstand:</strong> an old phone on a charger becomes a dim bedside clock with the date,
            in 12-hour time to match an alarm.
          </li>
          <li>
            <strong className="text-foreground">Café owner:</strong> a fullscreen clock on the TV behind the counter shows staff and
            customers the time and day at a glance.
          </li>
          <li>
            <strong className="text-foreground">Podcaster:</strong> a second monitor runs it in 24-hour mode with seconds, as a studio clock
            for hitting segment times while recording.
          </li>
        </ul>
      </Section>

      <Section wide id="desktop-heading" title="Desktop Use">
        <p className={p}>
          The page runs in a browser tab rather than installing as a system clock screensaver, so it can&apos;t start by itself when your
          computer goes idle. Open it in fullscreen whenever you step away, or leave it on a spare monitor as a permanent fullscreen clock.
          It looks the same on Windows, Mac, Linux and Chromebooks, because the browser draws every card.
        </p>
        <p className={p}>
          People searching for an online clock full screen or a digital clock full screen usually want exactly this: the time and nothing
          else, as large as the display allows. A flip clock online also saves you from installing a desktop clock screensaver from an
          unknown site.
        </p>
        <h3 className={h3}>Study Sessions</h3>
        <p className={p}>
          A clock for studying should be easy to read and easy to ignore. Hide the seconds, choose Light in daytime, and keep the time
          visible while you study instead of checking a phone full of notifications. It also makes it simple to turn a tablet into a desk
          clock for exam revision, where a quick glance replaces unlocking a phone.
        </p>
      </Section>

      <Section wide id="timer-heading" title="Timer Options">
        <p className={p}>
          There is no flip clock timer mode here: the cards always show the current time. The flip clock with seconds is fine for rough
          timing, but to count down or up, use one of these:
        </p>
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
        <p className={p}>
          Want something playful on the spare screen instead? Run the <Link href="/dvd-screensaver" className={link}>DVD screensaver</Link>.
        </p>
      </Section>
    </div>
  )
}
