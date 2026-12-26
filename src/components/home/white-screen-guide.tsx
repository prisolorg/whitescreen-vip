import type { ReactNode } from 'react'
import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Keyword-led sections for the White Screen page (English), in the heading order the user set on 2026-11-30:
 * bright → blank → light source → test → practical uses → background downloads.
 */

export function WhiteScreenGuide() {
  return (
    <>
      {/* Cluster: bright white screen (~23.8K/mo) */}
      <Section id="bright-heading" title="Bright White Screen: Maximum Brightness on Any Display">
        <p className={p}>
          The bright white screen above is pure white (#FFFFFF) at 100%, the brightest color any display can show. How bright it
          actually looks depends on your device&apos;s own brightness setting, because a website can&apos;t raise the hardware
          backlight for you.
        </p>

        <h3 className={h3}>How to Push Brightness Past the Default</h3>
        <ul className={ul}>
          <li>Keep the white screen tool's Brightness slider at 100% and choose Neutral or Cool.</li>
          <li>Turn your device brightness all the way up (table below); most devices don&apos;t start at their maximum.</li>
          <li>Switch off the tint and power-saving modes in the table&apos;s last column.</li>
        </ul>

        <Table
          caption="Where to find maximum brightness on each device"
          head={['Device', 'Max brightness', 'Turn off for pure white']}
          rows={[
            ['Windows 10/11', 'Quick Settings (Win + A) brightness slider', 'Night light, battery saver, content-adaptive brightness'],
            ['Mac', 'Brightness keys or Control Center → Display', 'Night Shift, True Tone, auto-brightness'],
            ['iPhone / iPad', 'Control Center slider', 'Night Shift, True Tone, Low Power Mode'],
            ['Android', 'Quick Settings slider', 'Adaptive brightness, eye comfort / night light'],
            ['Smart TV', 'Picture mode Vivid or Standard, backlight to max', 'Eco / energy-saving picture modes'],
          ]}
        />

        <h3 className={h3}>Is Maximum Brightness Safe for Your Eyes?</h3>
        <p className={p}>
          A steady, solid white doesn&apos;t flicker or flash, but full brightness in a dark room can feel harsh. Lower the slider or
          pick Warm when you only need soft light, and for long sessions follow the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds.
        </p>
      </Section>

      {/* Cluster: blank / plain (~13.6K) + pure / all / full white (~8.5K) */}
      <Section id="blank-heading" title="Blank White Screen With Nothing on It">
        <p className={p}>
          A blank white screen is just that: an all-white page with no text, icons or cursor. A plain page like this works as a
          clean backdrop, a light panel or a way to clear your screen in one tap. The cursor hides after a moment of no movement, so
          nothing breaks the white.
        </p>

        <h3 className={h3}>Pure White vs Warm, Soft and Off-White Shades</h3>
        <p className={p}>
          For a softer look than pure white, use the Cool, Neutral and Warm buttons and the Brightness slider.
        </p>
        <Table
          caption="Shades of white you can get with the Cool, Neutral and Warm buttons"
          head={['Shade', 'How to get it', 'Color temperature']}
          rows={[
            ['Pure white (#FFFFFF)', 'Neutral, Brightness 100%', '6500K, the D65 daylight standard'],
            ['Cool white', 'Cool, Brightness 100%', '9000K, like an overcast sky'],
            ['Warm white', 'Warm', '3000K, like a warm indoor bulb'],
            ['Soft / off-white', 'Warm + Brightness 60–80%', '3000K, dimmed'],
          ]}
        />
        <p className={p}>Lower Kelvin means more orange light; higher Kelvin means bluer light.</p>

        <h3 className={h3}>Off-White Hex Codes</h3>
        <p className={p}>
          For a fixed off-white shade instead of a warmth setting, enter its hex code in the custom color picker.
        </p>
        <Table
          caption="Common off-white shades and their hex codes"
          head={['Shade', 'Hex code', 'Looks like']}
          rows={[
            ['Ivory', '#FFFFF0', 'White with a faint yellow tint'],
            ['Cream', '#FFFDD0', 'Soft, buttery yellow-white'],
            ['Linen', '#FAF0E6', 'Warm, slightly pink beige-white'],
            ['Floral White', '#FFFAF0', 'Barely warm, close to pure white'],
            ['Off-White', '#FAF9F6', 'Neutral white with less glare'],
          ]}
        />
        <p className={p}>
          All ten shades are also in the white background collection linked in the download section below.
        </p>
      </Section>

      {/* Cluster: white screen for light / flashlight / lighting (~10.2K) */}
      <Section id="light-heading" title="Using Your Display as a Light Source">
        <p className={p}>
          A white display makes a soft, even light source and the easiest way to turn your screen into a light. At full brightness it gives off a surprisingly bright white light. Turn up the Brightness slider and your device brightness, choose a warmth, and switch on Keep screen awake so the light doesn&apos;t go out
          mid-call.
        </p>
        <Table
          caption="Suggested settings for using a white screen for light"
          head={['Use', 'Warmth', 'Tip']}
          rows={[
            ['Video calls (Zoom, Teams, Meet)', 'Warm or Neutral', 'Place the screen just behind your webcam, slightly above eye level'],
            ['Makeup and selfies', 'Neutral', 'Face the screen straight on for even, shadow-free light'],
            ['Reading light', 'Warm', 'Lower the slider to 60–80% to cut glare'],
            ['Product photos', 'Cool', 'Use a second device as fill light from the side'],
            ['Quick flashlight', 'Neutral', 'Fullscreen on your phone at full brightness'],
          ]}
        />

        

        <h3 className={h3}>Reading Light for Books and Notes</h3>
        <p className={p}>
          A white screen online works as a reading light for books, documents and study notes at whatever brightness you choose,
          without a separate lamp. Unlike a bulky table lamp, it takes up no extra space and goes wherever your device goes.
        </p>
        <p className={p}>
          Keep evening light low, though. &ldquo;Compared with dim light, exposure to room light before bedtime suppressed melatonin onset
          in 99% of individuals and shortened melatonin duration by about 90 minutes,&rdquo; notes a study in the Journal of Clinical
          Endocrinology &amp; Metabolism (
          <a href="https://pubmed.ncbi.nlm.nih.gov/21193540/" className={link} target="_blank" rel="noopener noreferrer">
            Gooley et al., 2011
          </a>
          ). Choose Warm and a lower brightness at night.
        </p>

        <h3 className={h3}>Power Cut Flashlight</h3>
        <p className={p}>
          When the power goes out, open this white bright screen on a charged phone, tablet or laptop at full brightness to move around a dark
          room. This white light screen is gentler on the eyes than the camera flash and won&apos;t wake anyone; turn on Keep screen awake so it
          stays lit.
        </p>
        <p className={p}>
          Want more control? Try the <Link href="/ring-light" className={link}>Ring Light</Link> for a circular catchlight or{' '}
          <Link href="/zoom-lighting" className={link}>Zoom Lighting</Link> for exact color temperature.
        </p>
      </Section>

      {/* Cluster: white screen test (~2.3K) + dust / cleaning / cracks */}
      <Section id="test-heading" title="White Screen Test for Dead Pixels and Dust">
        <p className={p}>
          A full white screen is the quickest display check for dead pixels, uneven backlight, color tint and dust. Go fullscreen at full
          brightness and look across the whole white display.
        </p>

        <h3 className={h3}>What to Look For During the Test</h3>
        <Table
          caption="What the test can reveal"
          head={['What you see', 'What it may mean', 'Next step']}
          rows={[
            ['Black or dark dots', 'Dead pixels', <Link key="d" href="/dead-pixel-test" className={link}>Dead pixel test</Link>],
            ['Patches, dark corners or clouds', 'Uneven backlight', <Link key="u" href="/gray-screen" className={link}>Grey screen</Link>],
            ['White looks yellow, blue or pink', 'Color settings or panel tint', <Link key="c" href="/screen-color-test" className={link}>Screen color test</Link>],
            ['Faint shapes of old images', 'Burn-in or image retention', <Link key="b" href="/screen-burn-in-test" className={link}>Burn-in test</Link>],
            ['Specks that move when you wipe', 'Dust or smudges, not pixels', 'Clean the screen and check again'],
          ]}
        />
        <p className={p}>
          Then switch to the <Link href="/black-screen" className={link}>black screen</Link>: stuck pixels and backlight bleed show up best on
          black. The <Link href="/blue-screen" className={link}>Blue Screen</Link> helps spot color accuracy issues. Use the grey screen
          for banding and uniformity; white hides those but shows dust and dark
          pixels best.
        </p>

        <h3 className={h3}>Spotting Dust and Smudges Before Cleaning</h3>
        <p className={p}>
          A white display makes fingerprints, dust and streaks easy to see on monitors, TVs and phones. Turn the display off, wipe it with a microfiber cloth and a screen-safe cleaner, then open this page again to
          check for spots you missed.
        </p>

        <h3 className={h3}>Checking a Phone for Cracks or Damage</h3>
        <p className={p}>
          Hairline cracks, pressure marks and dark spots stand out against a white display. Tilt the phone under a light as well, since some
          cracks only show at an angle.
        </p>

        <h3 className={h3}>OLED Wear Facts</h3>
        <p className={p}>
          A full white screen lights every pixel equally, so it ages an OLED panel evenly and can&apos;t leave a ghost shape behind.
          Burn-in comes from things that stay in one place for hours, such as status bars, logos and on-screen controls. Fullscreen hides
          the browser bars, which removes most of that risk. For long sessions, lower the brightness, and if you already see faint
          shapes, run the burn-in test from the table above.
        </p>
      </Section>

      <WhiteScreenUses />

      {/* Cluster: white screen background / page / image (~5K) */}
      <Section id="background-heading" title="Background Images to Download (PNG & JPG)">
        <p className={p}>
          Need a white screen background as a file? Use Download in the white screen tool to save a pure white PNG or JPG at the size you need. Your chosen
          brightness and warmth are applied to the image.
        </p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Desktop and TV:</strong> 1080p, 2K and 4K.
          </li>
          <li>
            <strong className="text-foreground">Phone and tablet:</strong> Phone (1080×2400).
          </li>
          <li>
            <strong className="text-foreground">Custom:</strong> any width and height.
          </li>
          <li>
            <strong className="text-foreground">Video editing:</strong> download at your project&apos;s resolution (1080p or 4K) to use as a
            white-balance reference or a clean background plate.
          </li>
        </ul>
        <p className={p}>
          Looking for more white wallpapers and shades? Browse the{' '}
          <Link href="/backgrounds/white-background" className={link}>
            white background
          </Link>{' '}
          collection.
        </p>
      </Section>
    </>
  )
}

/** Practical uses: one H2, one H3 per group of related uses. */
const USES: { title: string; body: ReactNode[] }[] = [
  {
    title: 'Portrait Backdrops',
    body: [
      'For product photos, the display makes a small, even backdrop that keeps colors accurate and gives ecommerce listings and still-life shots a clean look.',
      'In portrait photography, a full white background highlights a person’s features and expressions, which suits headshots and profile photos. A screen stays cool, unlike hot studio lamps.',
    ],
  },
  {
    title: 'YouTube Backdrops',
    body: [
      'As a YouTube background, a white screen background gives a clean, minimal look that keeps product reviews, tutorials and talking-head videos front and center.',
    ],
  },
  
  {
    title: 'Tracing, Flipbooks and Animation Frames',
    body: [
      'A bright white screen can act as a virtual lightbox. Lay paper over a tablet at full brightness to trace sketches, practice calligraphy or cut stencils; tape the paper down and trace gently without pressing hard on the screen.',
      <>
        To stop accidental taps while tracing, turn on your tablet's built-in touch lock (in its Accessibility or Security
        settings) so pencil pressure can't exit fullscreen. For the full setup, including paper weight and pencil choice, see the{' '}
        <Link href="/guides/fullscreen-white-screen-for-drawing-and-tracing/" className={link}>step-by-step tracing guide</Link>.
      </>,
      'Animators use the same even light to align drawings frame by frame and spot errors before flipping through the pages, which is how a flipbook creates the illusion of movement.',
    ],
  },
  {
    title: 'Study Sessions and Dual-Monitor Focus',
    body: [
      'A plain white page with nothing on it removes distractions from your field of view, which makes it easier to stay on task while you study. In a dual-display setup, a completely white monitor acts as a soft desk light while the other holds your work.',
    ],
  },
  {
    title: 'Eye Breaks Between Light and Dark Modes',
    body: [
      'When you work for long stretches, switch to a plain white page or a full black screen for a short break. A blank screen gives your eyes a rest from busy content, which helps you feel more comfortable when you get back to work.',
    ],
  },
  {
    title: 'Presentations, Timers and Simple Digital Signage',
    body: [
      <>
        A white display behind your slides or on a second monitor keeps attention on your content, and a bright background makes a
        timer easy to read from across the room in kitchens and classrooms. For a full-screen countdown, open the{' '}
        <Link href="/countdown-timer" className={link}>countdown timer</Link>.
      </>,
      'For simple digital signage, overlay text or images on a bright white background and you have an eye-catching display for announcements and promotions in shops and at events.',
    ],
  },
  {
    title: 'Viewing X-Ray Films and Negatives',
    body: [
      'Need a quick backlight to look at an X-ray film or a film negative? This tool, with adjustable brightness, turns a laptop, tablet or monitor into a simple, portable viewer, which can help students, dental and veterinary staff, photographers, or anyone looking at their own films at home.',
      'To view an X-ray on your screen, set the Brightness slider and your device brightness to full, choose Cool for a neutral white, and press F for fullscreen. Turn on Keep screen awake, dim the room lights, and hold the film flat against the screen.',
      'It is a convenience, not a medical device: for diagnosis, rely on a proper viewer or the digital images and your clinician’s reading.',
    ],
  },
]

function WhiteScreenUses() {
  return (
    <Section id="uses-heading" title="20+ Practical Uses">
      <p className={p}>
        People use white screens for everything from photography to screen testing. Beyond the light and testing ideas above, here
        are more practical ways to put it to work.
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
