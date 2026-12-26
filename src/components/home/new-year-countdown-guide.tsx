import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Keyword-led sections for the New Year Countdown page (English). The tool counts to midnight on 1 January in the
 * visitor's time zone or one of 12 cities, fills the screen for the last 10 seconds, then shows fireworks and a
 * greeting for two minutes. No year or date is written into the copy, so it stays true every year.
 * Order: new year countdown / clock / live (~60K, ~550K in December) → how many days until new year (~50K) →
 * countdown on a TV for a party → time zones (who reaches midnight first) → related timers.
 */
export function NewYearCountdownGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: new year countdown / new years countdown / new year countdown clock / live / timer */}
      <Section wide id="how-heading" title="New Year Countdown: How to Use It">
        <ul className={ul}>
          <li>Open the page and the countdown clock starts by itself: days, hours, minutes and seconds to midnight on 1 January.</li>
          <li>It counts to midnight in your own time zone. To follow another country, pick a city under Count to midnight in.</li>
          <li>For the last 10 seconds the numbers fill the whole screen, so everyone can count down out loud.</li>
          <li>At midnight it shows Happy New Year with fireworks. Turn on Sound for a tick on each final second and a chime at zero.</li>
          <li>Pick a style that suits the room: Night sky, Gold, Black or White. Hide the seconds for a calmer screen earlier in the evening.</li>
        </ul>
        <p className={p}>
          Press F or tap Fullscreen and the live countdown fills the screen. In fullscreen the screen stays awake, so it won&apos;t dim
          before midnight.
        </p>
      </Section>

      {/* Cluster: how many days until new year / days until new year */}
      <Section wide id="days-heading" title="How Many Days Until New Year?">
        <p className={p}>
          The countdown at the top of this page always shows the exact time left, worked out from your device&apos;s clock. Early in
          the year you&apos;ll see the full number of days; in the final day it switches to hours, minutes and seconds only. The
          number changes at midnight wherever you are, not at midnight in one fixed place.
        </p>
      </Section>

      {/* New Year's Eve party use */}
      <Section wide id="party-heading" title="Putting the Countdown on a TV for Your Party">
        <ul className={ul}>
          <li><strong className="text-foreground">Smart TV:</strong> open this page in the TV&apos;s web browser and press Fullscreen.</li>
          <li><strong className="text-foreground">Laptop to TV:</strong> connect with an HDMI cable or screen casting, then go fullscreen on the TV screen.</li>
          <li><strong className="text-foreground">Projector:</strong> the Gold and Night sky styles look best on a wall in a dark room.</li>
          <li><strong className="text-foreground">Test it first:</strong> press Preview the ending to jump to the last 10 seconds and check the fireworks and sound, then it returns to the real time.</li>
          <li>Plug the laptop in, and turn the volume up if you want the chime.</li>
        </ul>
      </Section>

      {/* Time zones: who celebrates first */}
      <Section wide id="zones-heading" title="Who Reaches Midnight First?">
        <p className={p}>
          New Year moves around the world for about 25 hours. The first inhabited places to reach midnight are islands in Kiribati,
          and the last are American Samoa and nearby islands. Pick a city in the tool to count down with friends or family abroad.
        </p>
        <Table
          caption="When some cities reach midnight, in Coordinated Universal Time (UTC)"
          head={['Place', 'Midnight in UTC']}
          rows={[
            ['Kiribati (Line Islands)', '10:00 on 31 December'],
            ['Auckland', '11:00 on 31 December'],
            ['Sydney', '13:00 on 31 December'],
            ['Tokyo', '15:00 on 31 December'],
            ['India', '18:30 on 31 December'],
            ['Dubai', '20:00 on 31 December'],
            ['Berlin and Paris', '23:00 on 31 December'],
            ['London', '00:00 on 1 January'],
            ['New York', '05:00 on 1 January'],
            ['Los Angeles', '08:00 on 1 January'],
            ['American Samoa', '11:00 on 1 January'],
          ]}
        />
      </Section>

      {/* Related timers */}
      <Section wide id="related-heading" title="More Timers and Clocks">
        <ul className={ul}>
          <li>
            Counting down to something else, like a birthday or a party start? Use the{' '}
            <Link href="/countdown-timer" className={link}>countdown timer</Link> and choose Count down to a date.
          </li>
          <li>
            Just want the time on the screen after midnight? Try the <Link href="/flip-clock-screensaver" className={link}>flip clock</Link>.
          </li>
          <li>
            Timing party games? The <Link href="/stopwatch" className={link}>stopwatch</Link> counts up with lap times.
          </li>
        </ul>
      </Section>
    </div>
  )
}
