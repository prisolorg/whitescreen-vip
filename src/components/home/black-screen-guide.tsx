import type { ReactNode } from 'react'
import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Keyword-led sections for the Black Screen page (English). Order follows search demand:
 * fullscreen → black screen image → pure black → blank screen → second monitor → test → practical uses.
 */
export function BlackScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: fullscreen (~2.8K) + how to make my screen black */}
      <Section wide id="howto-heading" title="How to Open It in Fullscreen">
        <ul className={ul}>
          <li>Double-tap the preview or press F to turn your screen completely black, edge to edge.</li>
          <li>On a phone, tap the fullscreen icon in the corner of the preview.</li>
          <li>Turn on Keep screen awake so the display doesn&apos;t dim or sleep.</li>
          <li>Press Esc or double-tap again to exit. The cursor hides on its own while you stay still.</li>
        </ul>
      </Section>

      {/* Cluster: black screen image / picture / PNG / sizes (~25K) */}
      <Section wide id="image-heading" title="Download a Black Image or PNG">
        <p className={p}>
          Need a still image instead of a live screen? Use Download under the preview to save a pure black (#000000) PNG at the
          exact size you need. It&apos;s a lossless file, so the black stays solid with no compression noise.
        </p>
        <h3 className={h3}>Image Sizes You Can Download</h3>
        <Table
          caption="Image sizes you can download"
          head={['Size', 'Pixels', 'Good for']}
          rows={[
            ['1080p', '1920 × 1080', 'YouTube videos, slides, most monitors'],
            ['2K', '2560 × 1440', 'Gaming monitors and laptops'],
            ['4K', '3840 × 2160', '4K video timelines and TVs'],
            ['Phone', '1080 × 2400', 'Phone wallpaper, home and lock screen'],
            ['Custom size', 'Any size up to 8K, e.g. 1080 × 1920', 'Vertical video for Stories, Reels and Shorts, 8K projects'],
          ]}
        />
        <h3 className={h3}>Using It in Video Edits</h3>
        <p className={p}>
          Drop the 1080p or 4K black PNG into any video editor and stretch it to the length you need. It works as a black frame for
          intros, fades and gaps between clips, and saves rendering a separate clip.
        </p>
        <p className={p}>
          Want deeper or textured blacks? Browse the{' '}
          <Link href="/backgrounds/black-background" className={link}>
            black background
          </Link>{' '}
          collection.
        </p>
      </Section>

      {/* Cluster: all / full / pure / pitch / solid black (~10.8K) */}
      <Section wide id="pure-heading" title="Pure Black (#000000) on OLED vs LCD">
        <p className={p}>
          This black screen online shows pure black, RGB 0, 0, 0, the darkest value a display can be asked to show. How black it really looks
          depends on your panel.
        </p>
        <Table
          caption="How a full black screen looks on each type of display"
          head={['Display', 'What you see', 'Why']}
          rows={[
            ['OLED / AMOLED', 'A pitch-black display, no glow', 'Each pixel makes its own light and switches off on black'],
            ['Mini-LED', 'Very deep black', 'Local dimming zones turn the backlight down'],
            ['LCD (IPS, VA, TN)', 'Very dark gray in a dark room', 'The backlight stays on behind the panel'],
          ]}
        />
        <p className={p}>
          Not sure which you have? <Link href="/glossary/oled-vs-lcd" className={link}>OLED vs LCD</Link> explains the difference.
        </p>
      </Section>

      {/* Cluster: blank screen (~10.2K) + black page / website (~8K) */}
      <Section wide id="blank-heading" title="Blank Screen to Hide Your Display">
        <p className={p}>
          A full black screen hides everything on your display without turning it off, so apps, downloads and calls keep running.
        </p>
        <h3 className={h3}>Presentations, Projectors and Privacy</h3>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Presentations and projectors:</strong> blank the screen between slides or while people
            talk.
          </li>
          <li>
            <strong className="text-foreground">Privacy:</strong> cover your work with this black screen online in one tap when you step away.
          </li>
          <li>
            <strong className="text-foreground">Focus:</strong> clear a distracting second monitor.
          </li>
        </ul>
        <h3 className={h3}>A Black Page in Your Browser</h3>
        <p className={p}>
          Bookmark this black screen online to open a black page whenever you need one. Nothing else loads, there&apos;s no sign-up, and
          you can drag the window to any monitor before going fullscreen.
        </p>
      </Section>

      {/* Cluster: dark screen (~5.1K) + screensaver / blackout (~1.4K) */}
      <Section wide id="dark-heading" title="Dark Screen for a Second Monitor and Movie Nights">
        <p className={p}>
          Watching a movie or gaming on one display? Put a dark screen on the other so it stops lighting up the room. Move this window to
          the second monitor, go fullscreen and turn on Keep screen awake.
        </p>
        <h3 className={h3}>Blackout Screen Without Changing Power Settings</h3>
        <ul className={ul}>
          <li>Acts as a blackout screen or black screensaver to turn your screen completely black without touching your sleep or power settings.</li>
          <li>On OLED, black pixels are switched off, so pure black doesn&apos;t wear the panel like a static bright image.</li>
          <li>On LCD, turn the monitor&apos;s brightness down too for the darkest result.</li>
        </ul>
      </Section>

      {/* Supporting: display checks */}
      <Section wide id="check-heading" title="Black Screen Test for Backlight Bleed and Stuck Pixels">
        <p className={p}>
          In a dark room, a black display makes a few common faults easy to spot. For dead pixels and dust, check a{' '}
          <Link href="/" className={link}>
            plain full-screen white
          </Link>{' '}
          too.
        </p>
        <h3 className={h3}>What to Look For During the Test</h3>
        <Table
          caption="Problems a full black screen reveals"
          head={['What you see', 'What it is', 'Learn more']}
          rows={[
            ['Light leaking at the edges', 'Backlight bleed', <Link key="b" href="/screen-problems/backlight-bleed" className={link}>Backlight bleed</Link>],
            ['Glow that shifts as you move', 'IPS glow', <Link key="g" href="/screen-problems/ips-glow" className={link}>IPS glow</Link>],
            ['A dot that stays lit', 'Stuck or hot pixel', <Link key="d" href="/dead-pixel-test" className={link}>Dead pixel test</Link>],
            ['Banding or tint in near-black', 'OLED uniformity', <Link key="o" href="/oled-gray-test" className={link}>OLED grey uniformity test</Link>],
          ]}
        />
      </Section>

      <BlackScreenUses />
    </div>
  )
}

const USES: { title: string; body: ReactNode[] }[] = [
  {
    title: 'Save Power and Cut Glare During Breaks',
    body: [
      'Pausing a movie or game for a few minutes? Switch to a full black screen instead of shutting the computer down. Your apps keep running, the room goes dark, and on OLED and AMOLED displays black pixels draw almost no power, so it also saves battery.',
    ],
  },
  {
    title: 'Spot Smudges and Streaks Before Cleaning',
    body: [
      'A black display makes fingerprints, streaks and white specks stand out, especially with a lamp shining at an angle. Find the dirty spots first, then turn the display off and wipe only where it needs it. The same view also shows bright stuck pixels and backlight bleed.',
    ],
  },
  {
    title: 'Reduce Burn-In Risk on OLED and Plasma Screens',
    body: [
      'A static image left on an OLED or plasma screen for hours can age some pixels faster than others, leaving a faint ghost image. Showing a full black screen while you are away means no pixels are lit, so nothing static wears the panel. It lowers the risk; it does not undo burn-in that has already happened.',
    ],
  },
  {
    title: 'Study Sessions With Less Glare',
    body: [
      'Studying in a dim room with a second monitor or a tablet beside you? An all-black page on the spare display removes its glow and stray notifications, so your eyes stay on your notes. Many people also find dark mode more comfortable in low light.',
    ],
  },
  {
    title: 'Gaming and Design Setups',
    body: [
      'Gamers and designers use a black display on side monitors to stop glare during dark scenes and keep attention on the main display. It also helps when setting up a multi-screen layout: make your screen go black on each one to see which display is which and how dark it really gets.',
    ],
  },
  {
    title: 'Rest Your Eyes Between Long Screen Sessions',
    body: [
      'After hours at a bright display, a few minutes looking at a pitch-black display in a dim room gives your eyes a break from glare. Look away into the distance too.',
      <>
        If you want a soft glow rather than full darkness, try a dim{' '}
        <Link href="/red-screen" className={link}>
          red screen
        </Link>{' '}
        at low brightness instead.
      </>,
    ],
  },
  {
    title: 'Check Contrast and Shadows in Digital Art',
    body: [
      'Artists use a full black screen to judge how dark their display can go before editing shadows and contrast. Looking at artwork against a deep, clutter-free black helps you see where dark tones crush together or where highlights glow too much.',
    ],
  },
  {
    title: 'Distraction-Free Focus',
    body: [
      'Turn a busy second screen into a blackout screen so open tabs, chats and alerts disappear from view. With nothing bright in your peripheral vision, it is easier to stay on one task until it is done.',
    ],
  },
]

function BlackScreenUses() {
  return (
    <Section wide id="uses-heading" title="8 Practical Uses">
      <p className={p}>
        Black screens do more than hide your display. Here are eight practical ways people use it every day.
      </p>
      {USES.map((use) => (
        <div key={use.title}>
          <h3 className={h3}>{use.title}</h3>
          {use.body.map((para, i) => (
            <p key={i} className={p}>
              {para}
            </p>
          ))}
        </div>
      ))}
    </Section>
  )
}
