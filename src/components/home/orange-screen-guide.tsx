import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Orange Screen page (English). The main keyword sits in the H1 only; other headings describe the task.
 * Order follows demand: orange screen (~7.1K) → orange light / lighting / LED (~6.2K) → light orange / pale orange
 * (~4.8K; shades live on the Orange Background page) → amber / bright / dark orange (~0.1K) → color screens (~3.9K, linked).
 * No brand names. Facts match the studio tool: #FF8000; Warm (3500 K) shows #FF6100, Cool (8000 K) #DD7300; Brightness 10–100%
 * (50% shows #804000); Fullscreen button, double-tap, F and Esc; Keep screen awake; Download PNG at 1080p, 2K, 4K,
 * Phone 1080×2400 or a custom size, with brightness and warmth applied.
 */
export function OrangeScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: orange screen / orange full screen / orange monitor (~7.1K) */}
      <Section wide id="use-heading" title="Going Fullscreen and Keeping It On">
        <p className={p}>
          This page fills your display with warm orange, #FF8000 (full red, half green, no blue). Press Fullscreen, double-tap the preview
          or press F, then turn on Keep screen awake so the orange screen doesn&apos;t switch off. Press Esc to exit.
        </p>
        <h3 className={h3}>Everyday Uses and Settings</h3>
        <Table
          caption="Ways to use an orange screen"
          head={['Use', 'Settings', 'Tip']}
          rows={[
            ['Night light and reading', 'Brightness 30–60%', 'No blue channel, so it is gentler than white after dark'],
            ['Warm fill light for calls', 'Brightness 70–100%', 'Place the screen behind your camera, facing you'],
            ['Party, autumn and Halloween mood', 'Brightness 100%', 'Face the screen at a wall to spread the glow'],
            ['Wallpaper or slide background', 'Download PNG', '1080p, 2K, 4K, Phone (1080 × 2400) or a custom size'],
          ]}
        />
      </Section>

      {/* Cluster: orange light / orange lighting / orange LED / bright orange light / orange light on (~6.2K) */}
      <Section wide id="light-heading" title="A Warm Light With No Blue">
        <p className={p}>
          Any phone, tablet, laptop or TV becomes an orange light, no colored bulb or LED strip needed. With the blue channel switched off,
          it gives a calm, sunset-style glow that suits the evening.
        </p>
        <h3 className={h3}>Bright Glow or Soft Night Light</h3>
        <ul className={ul}>
          <li>Bright orange light: Brightness 100% on Neutral, in a dark room.</li>
          <li>Soft night light: Brightness 30–50%, so the room stays dim but you can still find your way.</li>
          <li>Dim before bed, then switch it off once you&apos;re ready to sleep. It&apos;s still a light.</li>
        </ul>
        <h3 className={h3}>Lighting for Photos and Video Calls</h3>
        <p className={p}>
          Hold a second device close to your subject for warm, flattering light. Moving it closer adds more light than raising brightness,
          because a display is much weaker than a lamp. For bright, neutral light on calls, use{' '}
          <Link href="/zoom-lighting" className={link}>Zoom Lighting</Link>.
        </p>
      </Section>

      {/* Cluster: light orange / light orange background / light orange screen / pale orange (~4.8K) */}
      <Section wide id="light-orange-heading" title="Light Orange and Pastel Shades">
        <p className={p}>
          The Brightness slider makes orange darker, not lighter. For a pale or light orange background, open the{' '}
          <Link href="/backgrounds/orange-background" className={link}>orange background</Link> page and pick a shade from its Shade menu:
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
        <p className={p}>Each one shows full screen or downloads as a free PNG.</p>
      </Section>

      {/* Cluster: amber screen / bright orange screen / dark orange / orange and black screen (~0.1K) */}
      <Section wide id="shade-heading" title="Bright, Red-Orange and Amber Tones">
        <p className={p}>Warmth and Brightness under the preview change the orange screen itself:</p>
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
        <h3 className={h3}>A Yellower Amber</h3>
        <p className={p}>
          For amber closer to a traffic light, the <Link href="/yellow-screen" className={link}>yellow screen</Link> on Warm shows
          #FFC100.
        </p>
        <h3 className={h3}>Saving Your Shade as an Image</h3>
        <p className={p}>
          Download PNG saves exactly what you see, with brightness and warmth applied, at 1080p, 2K, 4K, phone size or a custom size.
        </p>
      </Section>

      {/* Cluster: color screen / colour screen / screen color / full screen color / color screens (~3.9K) */}
      <Section wide id="colors-heading" title="More Full-Screen Colors">
        <p className={p}>
          The orange screen is one of a full set of solid colors. Browse them all in{' '}
          <Link href="/color-screens" className={link}>color screens</Link>, or switch to the{' '}
          <Link href="/red-screen" className={link}>red screen</Link> for an even warmer, dimmer light at night.
        </p>
      </Section>
    </div>
  )
}
