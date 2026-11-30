import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Motivational Quote Screensaver page, H1 "Motivational Quotes Screensaver" (English). The main keyword
 * sits in the H1 only; other headings describe the task. Order follows search demand: motivational / motivational
 * screensaver(s) / screen saver / quotes screensaver (~2.7K) → motivation post / posters / quotes for study table / study
 * room / theme for students (~1.9K) → motivational wallpaper / phone background / lock screen / inspirational quote
 * backgrounds / themes / HD (~1.6K). Hindi keywords, profile pictures (pfp / DP) and "motivational boy" are left out.
 * Facts match MotivationalQuoteScreensaver: 30 short quotes from classic authors and proverbs; starts on a random quote;
 * every 12 s by default (Seconds per quote 5–60 under More); Shuffle on by default (Next picks at random, Previous steps
 * back in list order); Pause / Resume; Show Clock puts the time in the bottom-right corner; backgrounds Night (navy to
 * indigo), Sunrise (orange, pink, purple), Forest (deep green), Paper (cream, dark text), Black; arrow keys and Space;
 * on-screen arrows hide in fullscreen; double-click or F for fullscreen. No wake lock on this tool.
 */
export function MotivationalQuotesGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: motivational / motivational screensavers / motivational screen saver / motivation screensaver / quotes screensaver (~2.7K) */}
      <Section wide id="how-heading" title="Inspirational Quote Rotation">
        <p className={p}>
          The motivational quotes screensaver shows one short quote at a time in large serif type, with the author underneath, and fades to
          a new one every 12 seconds. The 30 lines come from long-established writers and thinkers, such as Lao Tzu, Seneca, Marcus
          Aurelius, Benjamin Franklin, Thomas Edison and Mark Twain, plus a few old proverbs. It starts on a random quote each time you open
          it.
        </p>
        <h3 className={h3}>Timing and Shortcuts</h3>
        <Table
          caption="Motivational quotes screensaver controls"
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
          Double-click the preview or press F for fullscreen, where the arrows hide and only the quote is left. Press Esc to exit.
        </p>
      </Section>

      {/* Cluster: motivation post / motivation posters / motivational quotes for study table / posters for study room / theme for students (~1.9K) */}
      <Section wide id="study-heading" title="Study Desk Quotes">
        <p className={p}>
          Prop an old tablet or phone on your desk and you get a motivation poster that changes by itself, with nothing to print or pin up.
        </p>
        <ul className={ul}>
          <li>Turn on Show Clock so the screen doubles as a desk clock.</li>
          <li>Set Seconds per quote to 45 or 60 so the words don&apos;t pull your eyes away from your work.</li>
          <li>Pick Paper in a bright room, or Night or Black for late study sessions.</li>
          <li>Keep the device plugged in, and set its screen timeout to never or the longest option so it doesn&apos;t go to sleep.</li>
        </ul>
        <h3 className={h3}>Classroom Displays</h3>
        <p className={p}>
          On a TV or spare monitor, the motivational quotes screensaver gives a shared space something positive to glance at. The text
          scales with the screen, so it stays readable from across a room on an HD or 4K display.
        </p>
      </Section>

      {/* Cluster: motivational wallpaper / wall paper / phone background / lock screen / inspirational quote backgrounds / motivational themes / HD (~1.6K) */}
      <Section wide id="wallpaper-heading" title="Quote Wallpaper Backgrounds">
        <Table
          caption="Background themes"
          head={['Background', 'Look']}
          rows={[
            ['Night', 'Deep navy fading to indigo, the default'],
            ['Sunrise', 'Orange into pink and purple'],
            ['Forest', 'Dark green to teal'],
            ['Paper', 'Warm cream with dark text, the only light option'],
            ['Black', 'Plain black, the least distracting'],
          ]}
        />
        <p className={p}>
          There&apos;s no download button. To make a phone wallpaper or lock screen, open the motivational quotes screensaver on your phone,
          go fullscreen, pause on a quote you like and take a screenshot. On a computer, leave it running on a second monitor as a moving
          background.
        </p>
        <p className={p}>
          Want a different loop? Try the <Link href="/flip-clock-screensaver" className={link}>flip clock screensaver</Link> for a big
          retro clock.
        </p>
      </Section>
    </div>
  )
}
