import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Keyword-led sections for the Orange Screen page (English). Grouped by intent, in order of demand:
 * orange screen (~7.1K) → orange light / orange lighting / orange LED / bright orange light (~6.2K) →
 * light orange / light orange background / light orange screen / pale orange (~4.8K; shades live on the Orange Background
 * page) → color screen / colour screen / screen color / full screen color + variants (~3.9K; owned by Color Screens, linked) →
 * amber / bright / dark orange screen, orange monitor (~0.1K).
 * No brand names. Facts match the studio tool: #FF8000; Warm (3500 K) shows #FF6100, Cool (8000 K) #DD7300; Brightness 10–100%
 * (50% shows #804000); Fullscreen button, double-tap, F and Esc; Keep screen awake; Download PNG at 1080p, 2K, 4K,
 * Phone 1080×2400 or a custom size, with brightness and warmth applied.
 */
export function OrangeScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: orange screen / orange full screen / orange monitor (~7.1K) */}
      <Section wide id="use-heading" title="Orange Screen in Fullscreen, Ready in One Tap">
        <p className={p}>
          This orange screen fills your display with warm orange (#FF8000: full red, half green, no blue). Press Fullscreen, double-tap the
          preview or press F, and turn on Keep screen awake so the orange screen stays on. Esc exits.
        </p>
        <Table
          caption="Ways to use an orange screen"
          head={['Use', 'Settings', 'Tip']}
          rows={[
            ['Night light and reading', 'Brightness 30–60%', 'No blue channel, so it is gentler than white after dark'],
            ['Warm fill light for calls', 'Brightness 70–100%', 'Place the screen behind your camera, facing you'],
            ['Party, autumn and Halloween mood', 'Brightness 100%', 'Face the screen at a wall to spread the glow'],
            ['Orange wallpaper', 'Download PNG', '1080p, 2K, 4K, Phone (1080 × 2400) or a custom size'],
          ]}
        />
      </Section>

      {/* Cluster: orange light / orange lighting / orange LED / bright orange light / orange light on (~6.2K) */}
      <Section wide id="light-heading" title="Orange Screen Light: Warm Orange Lighting With No Blue">
        <p className={p}>
          An orange screen turns a phone, tablet, laptop or TV into an orange light without an orange LED or bulb. Because orange has no blue,
          it makes a calm evening light and a cozy, sunset-style glow.
        </p>
        <ul className={ul}>
          <li>Bright orange light: Brightness 100% and Neutral, in a dark room.</li>
          <li>Soft orange light for the night: Brightness 30–50%, so the room is dim but you can still see.</li>
          <li>Orange lighting for photos and video: hold a second screen close to the subject; moving it closer adds more light than raising brightness.</li>
        </ul>
        <p className={p}>
          A screen is not as strong as a lamp, so an orange screen light works best up close. For bright, neutral light, use the{' '}
          <Link href="/zoom-lighting" className={link}>Zoom Lighting</Link> tool.
        </p>
      </Section>

      {/* Cluster: light orange / light orange background / light orange screen / light yellow orange / pale orange / orange light background (~4.8K) */}
      <Section wide id="light-orange-heading" title="Light Orange Screen and Light Orange Background">
        <p className={p}>
          The orange screen goes darker with the Brightness slider, but not lighter. For a light orange background, open the{' '}
          <Link href="/backgrounds/orange-background" className={link}>Orange Background</Link> page and pick a shade in its Shade menu:
        </p>
        <Table
          caption="Lighter orange shades on the Orange Background page"
          head={['Shade', 'Hex', 'Looks']}
          rows={[
            ['Peach', '#FFE5B4', 'Pale, light orange'],
            ['Web Orange', '#FFA500', 'Lighter, yellow-orange'],
            ['Coral', '#FF7F50', 'Soft pinkish orange'],
            ['Tangerine', '#F28500', 'Juicy mid orange'],
          ]}
        />
        <p className={p}>Each shade shows full screen or downloads as a free PNG.</p>
      </Section>

      {/* Cluster: amber screen / bright orange screen / dark orange / orange and black screen (~0.1K) */}
      <Section wide id="shade-heading" title="Orange Screen Colors: Bright, Red-Orange and Amber">
        <Table
          caption="Orange shades you can set with the controls under the preview"
          head={['Shade', 'How to get it', 'Shows']}
          rows={[
            ['Bright orange (default)', 'Neutral, Brightness 100%', '#FF8000'],
            ['Red-orange', 'Warm', '#FF6100'],
            ['Softer, muted orange', 'Cool', '#DD7300'],
            ['Dark orange / amber glow', 'Brightness 50%', '#804000'],
            ['Deep brown-orange', 'Brightness 30%', '#4C2600'],
          ]}
        />
        <p className={p}>
          Want a yellower amber? The <Link href="/yellow-screen" className={link}>Yellow Screen</Link> on Warm shows #FFC100, close to amber.
          Download PNG saves your shade with brightness and warmth applied.
        </p>
      </Section>

      {/* Cluster: color screen / colour screen / screen color / coloured screen / full screen color / color screens (~3.9K) */}
      <Section wide id="colors-heading" title="Orange Screen and Other Color Screens">
        <p className={p}>
          The orange screen is one color screen in a set of full screen colors. Pick any screen color in the{' '}
          <Link href="/color-screens" className={link}>Color Screens</Link> collection, or switch to the{' '}
          <Link href="/red-screen" className={link}>Red Screen</Link> for an even warmer light and the{' '}
          <Link href="/" className={link}>white screen</Link> for bright, neutral light.
        </p>
      </Section>
    </div>
  )
}
