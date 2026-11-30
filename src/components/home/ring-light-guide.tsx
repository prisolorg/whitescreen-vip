import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Ring Light Online page (English). The main keyword sits in the H1 only; other headings describe the task.
 * Order follows search demand: ring light online / website / virtual (~800 + head) → ring light effect for selfies (~1.2K) →
 * makeup and mirror light (~1.4K) → colors (white, LED, circle ~160).
 * Facts match RingLight: Brightness 20–100%; Color White / Pink / Blue / Purple; More: Ring size 30–98% (default 70),
 * Thickness 3–30% (default 12), Color temperature 2700–6500 K (default 5000, White only), Fill center, Background Black / Gray.
 */
export function RingLightGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: ring light online / ring light website / online ring light / virtual ring light (~800) */}
      <Section wide id="how-heading" title="Turning a Spare Screen Into a Circle of Light">
        <p className={p}>
          This ring light online draws a glowing circle on your display, so a phone, tablet or second monitor becomes a virtual ring light
          with nothing to buy or install. Turn your device brightness all the way up, then double-tap the preview or press F to fill the
          screen with the ring.
        </p>
        <h3 className={h3}>Every Setting at a Glance</h3>
        <Table
          caption="Ring light online settings"
          head={['Setting', 'Range', 'Tip']}
          rows={[
            ['Brightness', '20–100%', 'Keep it at 100% unless the light feels harsh'],
            ['Color', 'White, Pink, Blue, Purple', 'White looks the most natural'],
            ['Ring size (More)', '30–98%, default 70%', 'Bigger rings give more light'],
            ['Thickness (More)', '3–30%, default 12%', 'Thicker rings are brighter'],
            ['Color temperature (More)', '2700–6500 K, default 5000 K', 'Shown for White only: lower is warmer'],
            ['Fill center (More)', 'On or off', 'On turns the whole circle into a light panel'],
            ['Background (More)', 'Black or Gray', 'Gray adds a little extra light around the ring'],
          ]}
        />
        <h3 className={h3}>Where to Place the Screen</h3>
        <p className={p}>
          Put the ring light online straight in front of you, just behind or around your camera, at eye level. Closer is brighter: a display is far
          weaker than a lamp, so moving it nearer helps more than any setting.
        </p>
      </Section>

      {/* Cluster: ring light effect / selfie ring light effect (~1K) + selfie / camera ring light (~150) */}
      <Section wide id="effect-heading" title="Getting Round Catchlights in Selfies and Video">
        <p className={p}>
          The look people want is a round reflection in each eye, plus soft, even light with few shadows. To get it:
        </p>
        <ul className={ul}>
          <li>Hold the screen straight in front of your face with the camera in the middle of the ring.</li>
          <li>Leave Fill center off, so the ring shape shows up as a circle in your eyes.</li>
          <li>Use a bigger, thicker ring for brighter selfies, and turn off overhead lights so the ring does the work.</li>
        </ul>
      </Section>

      {/* Cluster: light makeup / makeup light / selfie mirror light / mirror ring light (~1.4K) */}
      <Section wide id="makeup-heading" title="A Makeup Light Beside Your Mirror">
        <p className={p}>
          Prop the screen next to your mirror at eye level so your face is lit evenly from the front. The ring light online lights your face;
          it doesn&apos;t show a camera mirror.
        </p>
        <h3 className={h3}>Choosing Warm or Cool White</h3>
        <p className={p}>
          With White selected, set Color temperature to match where you&apos;ll be seen: around 5000–6500 K for daylight and offices, or
          2700–3500 K for a warm evening room. Matching the light helps foundation and blush look the same outside the mirror.
        </p>
      </Section>

      {/* Cluster: white ring light / LED / circle light (~160) */}
      <Section wide id="colors-heading" title="White, Pink, Blue or Purple?">
        <Table
          caption="Ring light online colors and when to use them"
          head={['Color', 'Best for']}
          rows={[
            ['White', 'Makeup, video calls and natural-looking photos'],
            ['Pink', 'Soft, flattering selfies'],
            ['Blue', 'Cool, moody photos and streams'],
            ['Purple', 'Party and creative lighting'],
          ]}
        />
        <p className={p}>
          Need flat light instead of a circle? Try <Link href="/zoom-lighting" className={link}>Zoom lighting</Link> for a frame around your
          call, or a <Link href="/" className={link}>full-screen white background</Link> for the most light a screen can give.
        </p>
      </Section>
    </div>
  )
}
