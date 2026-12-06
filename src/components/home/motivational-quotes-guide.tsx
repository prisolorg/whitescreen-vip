import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Motivational Quote Screensaver page, H1 "Motivational Quotes Screensaver" (English). Headings are
 * 2–3 words on related terms, without the H1. Keyword plan: main keyword twice in the body (intro + one FAQ); partials
 * motivational screensaver / quote screensaver / motivational wallpaper ×2; semantic inspirational quotes / positive
 * quotes / motivational posters ×2; line phrases "turn a tablet into a quote display" and "keep a positive quote on
 * screen" ×2; high-volume variants mentioned once each.
 * Facts match MotivationalQuoteScreensaver: 30 short quotes from classic authors and proverbs; starts on a random quote;
 * every 12 s by default (Seconds per quote 5–60 under More); Shuffle on by default (Next picks at random, Previous steps
 * back in list order); Pause / Resume; Show Clock puts the time in the bottom-right corner; backgrounds Night (navy to
 * indigo), Sunrise (orange, pink, purple), Forest (deep green), Paper (cream, dark text), Black; arrow keys and Space;
 * on-screen arrows hide in fullscreen; double-click or F for fullscreen. No wake lock on this tool.
 */
const tag = 'mr-1.5 mt-2 inline-block rounded-full border border-border px-2 py-0.5 text-xs text-foreground/80'

function Fit({ who, children, tags }: { who: string; children: React.ReactNode; tags: string[] }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <strong className="text-foreground">{who}</strong>
      <p className={p}>{children}</p>
      <div>
        {tags.map((t) => (
          <span key={t} className={tag}>{t}</span>
        ))}
      </div>
    </div>
  )
}

export function MotivationalQuotesGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="how-heading" title="Rotation Basics">
        <p className={p}>
          The motivational quotes screensaver shows one short quote at a time in large serif type, with the author underneath, and fades to
          a new one every 12 seconds. The 30 lines are classic inspirational quotes from long-established writers and thinkers, such as Lao
          Tzu, Seneca, Marcus Aurelius, Benjamin Franklin, Thomas Edison and Mark Twain, plus a few old proverbs. It starts on a random
          quote each time you open it, so the first line works like a quote of the day.
        </p>
        <p className={p}>
          Instead of scrolling through endless lists of motivational quotes online, you get one line at a time, big enough to read from
          across a room. It runs in any browser, so a phone, laptop, tablet or smart TV becomes a motivational screensaver with no app,
          account or download.
        </p>
        <h3 className={h3}>Timer Controls</h3>
        <Table
          caption="Quote screensaver controls"
          head={['Control', 'What it does']}
          rows={[
            ['Background', 'Night, Sunrise, Forest, Paper or Black'],
            ['Pause / Resume (or Space)', 'Holds the current quote on screen'],
            ['Seconds per quote (More)', '5 to 60 seconds, 12 by default'],
            ['Shuffle (More)', 'On by default for a random next quote; off to go through the list in order'],
            ['Show Clock (More)', 'Adds the time in the bottom-right corner'],
            ['Arrow keys or on-screen arrows', 'Next or previous quote'],
          ]}
        />
        <p className={p}>
          Double-click the preview or press F for fullscreen, where the arrows hide and only the quote is left. Press Esc to exit. Pause
          is the simplest way to keep a positive quote on screen all day, for example before an exam or a big meeting.
        </p>
      </Section>

      <Section wide id="wallpaper-heading" title="Theme Colors">
        <Table
          caption="Background themes"
          head={['Background', 'Look', 'Best for']}
          rows={[
            ['Night', 'Deep navy fading to indigo, the default', 'Evening rooms and TVs'],
            ['Sunrise', 'Orange into pink and purple', 'Gyms and energetic spaces'],
            ['Forest', 'Dark green to teal', 'Calm classrooms and waiting rooms'],
            ['Paper', 'Warm cream with dark text, the only light option', 'Bright offices and daytime desks'],
            ['Black', 'Plain black, the least distracting', 'Second monitors and OLED screens'],
          ]}
        />
        <p className={p}>
          Every background uses soft colors and large text, so it reads as an inspirational quote background rather than a busy slideshow.
          Short inspirational quotes need contrast more than decoration, which is why the text stays white or dark brown on every theme.
          Black is also the kindest choice on OLED screens left on for long periods.
        </p>
      </Section>

      <Section wide id="study-heading" title="Desk Setup">
        <p className={p}>
          An old tablet or phone propped on a desk turns into one of those motivational posters that changes by itself, with nothing to
          print or pin up. It is an easy way to turn a tablet into a quote display:
        </p>
        <ul className={ul}>
          <li>Turn on Show Clock so the screen doubles as a desk clock.</li>
          <li>Set Seconds per quote to 45 or 60 so the words don&apos;t pull your eyes away from your work.</li>
          <li>Pick Paper in a bright room, or Night or Black for late study sessions.</li>
          <li>Keep the device plugged in, and set its screen timeout to never or the longest option so it doesn&apos;t go to sleep.</li>
        </ul>
        <p className={p}>
          On a TV or spare monitor, the text scales with the screen, so it stays readable on an HD or 4K display. Unlike printed
          motivational posters, the words never fade in sunlight and never get stale on the wall. A fresh line every minute keeps positive
          quotes from turning into background noise.
        </p>
      </Section>

      <Section wide id="scenarios-heading" title="Where It Fits">
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Fit who="Student at a study table" tags={['Paper', '60 s', 'Clock on']}>
            A high-school student uses an old tablet to turn a tablet into a quote display beside their books. The slow timing keeps study
            motivation quotes in view without breaking focus, and the clock shows when the next break is due.
          </Fit>
          <Fit who="Gym owner with a wall TV" tags={['Sunrise', '10 s', 'Shuffle on']}>
            A small gym casts the page to the TV above the weights. Short, punchy positive quotes change every few sets, which suits members
            who only glance up between reps.
          </Fit>
          <Fit who="Office manager" tags={['Night', '20 s', 'Clock on']}>
            Looking for quotes for office spaces, a manager runs it on the break-room TV. The mix of motivational quotes for work and the
            corner clock gives staff something calm to read while the coffee brews.
          </Fit>
          <Fit who="Teacher starting the day" tags={['Forest', 'Paused', 'Fullscreen']}>
            A teacher opens it on the classroom projector each morning and pauses on the first line as a talking point. Daily motivational
            quotes like these make a quick warm-up, and the old authors make good motivational quotes for students to discuss.
          </Fit>
          <Fit who="Remote worker" tags={['Black', '30 s', 'Shuffle on']}>
            Instead of a static motivational desktop wallpaper, a designer keeps the quotes running on a second monitor. Black keeps it
            out of the way during calls, and Pause can keep a positive quote on screen during a tough deadline.
          </Fit>
        </div>
      </Section>

      <Section wide id="trick-heading" title="Wallpaper Trick">
        <p className={p}>
          There&apos;s no download button, but making a motivational wallpaper takes three steps: open the page on your phone, go
          fullscreen, then pause on a line you like and take a screenshot. Crop it and set it as a motivational phone wallpaper or a
          motivational lock screen.
        </p>
        <p className={p}>
          On a computer, the same screenshot works as a motivational quotes wallpaper, or leave the page running on a second monitor as a
          moving motivational wallpaper that never repeats in the same order twice.
        </p>
      </Section>

      <Section wide id="more-heading" title="Similar Loops">
        <p className={p}>
          Want a different inspirational screensaver? Try the{' '}
          <Link href="/flip-clock-screensaver" className={link}>flip clock screensaver</Link> for a big retro clock, or the{' '}
          <Link href="/dvd-screensaver" className={link}>DVD screensaver</Link> for a bouncing logo. Either one makes a good second
          motivational screensaver for a shared TV.
        </p>
      </Section>
    </div>
  )
}
