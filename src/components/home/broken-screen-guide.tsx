import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Broken Screen Prank page (English). Headings are 2–3 words on related terms, without the H1 or the
 * top-volume keyword ("broken screen"). Order follows search demand: cracked screen styles (~24K + shattered ~1.3K) →
 * computer, laptop, Chromebook and TV (~9.5K) + phone (~750) → prank tips (~7.8K) → image and wallpaper (~4.5K) →
 * real damage check (repair intent).
 * Facts match BrokenScreen: Crack style Realistic glass (default) / Missing piece / Phone drop / Tempered glass / Black spot (switches Screen off to Wallpaper; clicks add small spots) / Hairline; tap or click to add an impact (the latest 8 stay; changing style clears them); New crack draws a fresh random
 * crack; settings card: Background Wallpaper / Lock screen (live clock) / Screen off (default) / White, Crack sound (on by default),
 * Download PNG at the device's screen resolution (capped at 4096 px; Lock screen adds the time and date). F or the
 * Fullscreen button (a click adds a crack, so there is no double-click fullscreen).
 */
export function BrokenScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: cracked screen / crack screen / screen crack (~24K) + shattered / smashed / realistic (~1.3K) */}
      <Section wide id="styles-heading" title="Crack Styles">
        <p className={p}>
          Pick a style for the fake cracked screen in the settings, then tap or click anywhere to make your screen look broken at that point. Each tap adds a new impact with
          its own sound, so the damage spreads the way real glass does. The latest eight impacts stay on screen, and New crack wipes
          them for a fresh random pattern, so no two fake broken screens look the same.
        </p>
        <Table
          caption="Crack styles and what they look like"
          head={['Style', 'Looks like']}
          rows={[
            ['Realistic glass', 'A full shatter: the whole pane broken into shards around one impact, with glass dust (the default)'],
            ['Missing piece', 'A cracked screen with a chunk of glass knocked out and cracks bending around the hole'],
            ['Phone drop', 'A dropped phone that landed on its corner, with long cracks sweeping across'],
            ['Tempered glass', 'Shattered glass crazed into hundreds of small chunks'],
            ['Black spot', 'A dead black patch with a violet edge and a few dead pixels, for laptops and phones; it shows best on a light background'],
            ['Hairline', 'A thin, realistic crack that is easy to miss at first'],
          ]}
        />
      </Section>

      {/* Cluster: broken computer screen / cracked computer screen / laptop / PC / Chromebook / TV (~9.5K) + phone (~750) */}
      <Section wide id="computer-heading" title="Laptop and PC Setup">
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>To prank someone with a cracked screen, open the fake broken screen on the laptop, PC, Chromebook or smart TV you want to fool.</li>
          <li>Pick a background in the settings: Screen off looks like a dead, broken screen, Wallpaper like a normal desktop.</li>
          <li>Press F or the Fullscreen button, then add a crack or two where a knock would land.</li>
          <li>Step back. The cursor hides on its own once the mouse is still.</li>
        </ol>
        <h3 className={h3}>Phones and Tablets</h3>
        <p className={p}>
          In the phone&apos;s browser, choose the Lock screen background, which shows a live clock, then go fullscreen and place the crack effect
          near a corner to make your screen look broken right where a real drop would hit. The crack sound is on by default; turn off Crack sound in the settings for a silent setup.
        </p>
      </Section>

      {/* Cluster: broken screen prank / cracked screen prank / fake broken screen (~7.8K) */}
      <Section wide id="prank-heading" title="Best Reaction Tips">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Keep it short.</strong> A good cracked screen prank ends with a quick reveal and a laugh.
          </li>
          <li>
            <strong className="text-foreground">Pick the moment.</strong> The best time to prank someone with a cracked screen is April
            Fools, Halloween or a quiet office afternoon, when friends, family or coworkers least expect it.
          </li>
          <li>
            <strong className="text-foreground">Pick the right person.</strong> Skip anyone who would be truly upset about a damaged device.
          </li>
          <li>
            <strong className="text-foreground">Reveal it fast.</strong> Press Esc or close the tab and the cracks disappear. Nothing on
            the device changes.
          </li>
        </ul>
        <p className={p}>
          Want another one? Try the <Link href="/hacked-screen" className={link}>hacked screen prank</Link> or the{' '}
          <Link href="/fake-blue-screen-of-death" className={link}>fake blue screen of death</Link>.
        </p>
      </Section>

      {/* Cluster: cracked screen effect / overlay / video / social media / tech review / screen protector (competitor gap) */}
      <Section wide id="content-heading" title="Video and Content Uses">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Video overlay:</strong> record the crack effect in fullscreen and drop it into a clip for
            a dramatic &ldquo;dropped phone&rdquo; moment on social media.
          </li>
          <li>
            <strong className="text-foreground">Tech reviews:</strong> show what a smashed display looks like when talking about durability,
            without breaking a real device.
          </li>
          <li>
            <strong className="text-foreground">Screen protector demos:</strong> put shattered glass beside a protected screen in a talk or
            presentation on device care.
          </li>
        </ul>
      </Section>

      {/* Cluster: broken screen image / picture / prank wallpaper / realistic broken screen wallpaper (~4.5K) */}
      <Section wide id="image-heading" title="Cracked Wallpaper Download">
        <p className={p}>
          Want a still picture instead of a live effect? Crack the glass the way you like, then press Download PNG in the settings. The image
          matches your device&apos;s screen resolution, and the Lock screen version includes the time and date. Set it as a lock screen or
          desktop wallpaper and the broken screen look lasts all day.
        </p>
      </Section>

      {/* Repair intent: broken screen / broken computer screen / damaged screen / see cracks (~190) */}
      <Section wide id="real-heading" title="Real Damage Check">
        <p className={p}>Not here for a joke? If you think you have a real broken display, these quick checks help you tell physical damage from a software or panel problem:</p>
        <Table
          caption="Signs of real screen damage"
          head={['What you see', 'Check with']}
          rows={[
            ['Cracks you can feel or see with the screen off', <Link key="w" href="/" className={link}>White screen</Link>],
            ['Black blotches or spreading ink', <Link key="d" href="/dead-pixel-test" className={link}>Dead pixel test</Link>],
            ['Parts of the screen ignore your touch', <Link key="t" href="/touch-screen-test" className={link}>Touch screen test</Link>],
            ['Lines, flicker or odd colors', <Link key="s" href="/screen-problems" className={link}>Screen problems guide</Link>],
          ]}
        />
      </Section>
    </div>
  )
}
