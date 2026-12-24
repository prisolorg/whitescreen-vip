import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Ring Light Online page (English H1, 320). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan (Keywords Everywhere, US): main keyword ~3 in body; partials online ring light (320), virtual ring light (140);
 * semantic soft light (4.4K), selfie light (2.4K), fill light (1.6K); mentions ring light effect, ring light for zoom / webcam /
 * makeup, webcam lighting, video call lighting. "ring light" alone (40.5K) is mostly product intent.
 * Line phrases: "light your face for video calls", "get round catchlights in your eyes".
 * Facts match RingLight: Brightness 20–100%; Color White / Pink / Blue / Purple; More: Ring size 30–98% (default 70),
 * Thickness 3–30% (default 12), Color temperature 2700–6500 K (default 5000, White only), Fill center, Background Black / Gray.
 */
export function RingLightGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: ring light online / online ring light / virtual ring light / ring light screen (~1K) */}
      <Section wide id="how-heading" title="Glow Setup">
        <p className={p}>
          This ring light online draws a glowing circle on your display, so a phone, tablet or second monitor becomes a virtual ring light
          with nothing to buy or install. Turn your device brightness all the way up, then double-tap the preview or press F to fill the
          display with the circle. It is a soft light source that helps you light your face for video calls, selfies and makeup.
        </p>
        <h3 className={h3}>Setting Ranges</h3>
        <Table
          caption="Settings and what they do"
          head={['Setting', 'Range', 'Tip']}
          rows={[
            ['Brightness', '20–100%', 'Keep it at 100% unless the light feels harsh'],
            ['Color', 'White, Pink, Blue, Purple', 'White looks the most natural'],
            ['Ring size (More)', '30–98%, default 70%', 'Bigger circles give more light'],
            ['Thickness (More)', '3–30%, default 12%', 'Thicker bands are brighter'],
            ['Color temperature (More)', '2700–6500 K, default 5000 K', 'Shown for White only: lower is warmer'],
            ['Fill center (More)', 'On or off', 'On turns the whole circle into a light panel'],
            ['Background (More)', 'Black or Gray', 'Gray adds a little extra light around the circle'],
          ]}
        />
        <h3 className={h3}>Screen Placement</h3>
        <p className={p}>
          Put the display straight in front of you, just behind or around your camera, at eye level. Closer is brighter: a screen is far
          weaker than a lamp, so moving it nearer helps more than any setting. About 30–50 cm (a forearm&apos;s length) from your face is a good starting point for a phone or tablet.
        </p>
      </Section>

      {/* Cluster: ring light effect (1.3K) / selfie light (2.4K) / ring light for selfie */}
      <Section wide id="effect-heading" title="Catchlight Effect">
        <p className={p}>
          The ring light effect people want is a round reflection in each eye, plus even light with few shadows. To get round catchlights
          in your eyes:
        </p>
        <ul className={ul}>
          <li>Hold the display straight in front of your face with the camera in the middle of the circle.</li>
          <li>Leave Fill center off, so the shape shows up as a ring in your eyes.</li>
          <li>Use a bigger, thicker band for a brighter selfie light, and turn off overhead lights so the glow does the work.</li>
        </ul>
        <h3 className={h3}>Glasses Glare</h3>
        <p className={p}>
          Wear glasses? Raise the display a little above eye level and tilt it down, or move it slightly to one side, so the reflection
          lands outside your lenses. Lowering Brightness to about 70% and using a thinner band also shrinks the glare without losing the
          catchlight.
        </p>
      </Section>

      {/* Cluster: ring light for zoom / webcam / laptop + webcam lighting / video call lighting (~2.8K) */}
      <Section wide id="devices-heading" title="Device Options">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Laptop calls:</strong> as a ring light for zoom or any meeting app, open this page on a
            tablet or phone propped behind the laptop, since the call needs the laptop screen.
          </li>
          <li>
            <strong className="text-foreground">Desktop webcam:</strong> a second monitor makes a steady ring light for webcam setups.
            Put the camera at the top center of the circle for even webcam lighting.
          </li>
          <li>
            <strong className="text-foreground">Phone selfies:</strong> use a second phone or tablet as a virtual ring light and the phone
            you hold as the camera. A small selfie light like this works best within arm&apos;s length.
          </li>
          <li>
            <strong className="text-foreground">One device only:</strong> on a single laptop screen, put the browser window beside the call window instead of going fullscreen.
          </li>
        </ul>
        <p className={p}>
          Good video call lighting comes from the front and slightly above eye level; light from behind you, like a window, turns your face
          into a silhouette.
        </p>
      </Section>

      {/* Cluster: ring light for makeup (590) / makeup light / mirror */}
      <Section wide id="makeup-heading" title="Mirror Side Light">
        <p className={p}>
          Prop the display next to your mirror at eye level, and it works as a ring light for makeup that lights your face evenly from the
          front. It lights you; it doesn&apos;t show a camera mirror. Wipe the mirror and the display first, since smudges scatter the light and blur the edges you want to see.
        </p>
        <h3 className={h3}>White Balance</h3>
        <p className={p}>
          With White selected, set Color temperature to match where you&apos;ll be seen: around 5000–6500 K for daylight and offices, or
          2700–3500 K for a warm evening room. Matching the light helps foundation and blush look the same outside the mirror. Check the result in daylight before an important event.
        </p>
      </Section>

      {/* Scenarios: one person per time of day. */}
      <Section wide id="clock-heading" title="Around the Clock">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">8 am, remote worker.</strong> A tablet behind the laptop on White at 5000 K, Brightness
            100%, to light your face for video calls before the first meeting.
          </li>
          <li>
            <strong className="text-foreground">Noon, online seller.</strong> Fill center on and Ring size 98%, so the whole circle becomes
            a small fill light for close-ups of candles and jewelry.
          </li>
          <li>
            <strong className="text-foreground">5 pm, makeup artist.</strong> White at 6500 K beside the mirror for a client who will be
            photographed outdoors.
          </li>
          <li>
            <strong className="text-foreground">8 pm, streamer.</strong> Purple on a second monitor, Background Gray, for a moody glow at
            the edge of the frame.
          </li>
          <li>
            <strong className="text-foreground">11 pm, teen.</strong> Pink at 60% brightness on an old phone, holding it close to get round
            catchlights in your eyes for a late selfie.
          </li>
        </ul>
      </Section>

      {/* Cluster: white / colored ring light (~160) */}
      <Section wide id="colors-heading" title="Color Moods">
        <p className={p}>
          The ring light online offers four colors. Color temperature only applies to White; Pink, Blue and Purple are fixed tints meant
          for mood rather than accurate skin tones.
        </p>
        <Table
          caption="Light colors and when to use them"
          head={['Color', 'Best for']}
          rows={[
            ['White', 'Makeup, video calls and natural-looking photos'],
            ['Pink', 'Soft, flattering selfies'],
            ['Blue', 'Cool, moody photos and streams'],
            ['Purple', 'Party and creative lighting'],
          ]}
        />
      </Section>

      {/* Supporting: screen vs a real LED light */}
      <Section wide id="led-heading" title="Screen vs LED">
        <p className={p}>
          A screen is free and always with you, and it gives a soft light that flatters faces at arm&apos;s length. A real LED
          lamp is several times brighter, so it wins for filming from across a room or in daylight. Many people use a screen as a fill light
          on one side and a lamp or window as the main light. That mix softens shadows under the eyes and chin while the brighter
          source does most of the work.
        </p>
        <p className={p}>
          Need flat light instead of a circle? Try <Link href="/zoom-lighting" className={link}>Zoom lighting</Link> for a frame around your
          call, or a <Link href="/" className={link}>full-screen white background</Link> for the most light a screen can give. As an online
          ring light, this page shines when the camera is close.
        </p>
      </Section>
    </div>
  )
}
