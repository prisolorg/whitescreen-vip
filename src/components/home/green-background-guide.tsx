import Link from 'next/link'
import { Section, Table, link, p, ul } from '@/components/home/guide-parts'

/**
 * Keyword-led sections for the Green Background page (English). Grouped by intent, in order of demand:
 * green background / background green / green bg / bg green / green backgrounds / green colour background / plain, solid green
 * background + misspellings (~330K) → green background hd / background green hd / high resolution / png / download / for editing
 * (~21K) → green background design / cool, pretty, elegant green background / green vector / green mix / theme (~14K) →
 * light green background / pista colour background / soft, pale green (~12K; Light Green and Pistachio shades) →
 * green and white / green white background (~2.4K) → dark green background (~0.1K, covered by the shade table).
 * Bengali, Arabic, Hindi, Turkish and Malay/Indonesian terms are left to the localized pages.
 * No brand names. Facts match the background tool: Fullscreen button, double-tap, F and Esc; Shade menu from
 * src/lib/background-shades.ts; Download PNG menu with 1080p, 2K, 4K, Phone 1080×2400 and a custom size up to 8192 px;
 * Copy CSS copies the chosen shade.
 */
export function GreenBackgroundGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: green background / background green / green bg / green backgrounds / green colour background / plain, solid green (~330K) */}
      <Section wide id="how-heading" title="Green Background: Show It Full Screen or Download It">
        <Table
          caption="How to use this page"
          head={['You want', 'Do this']}
          rows={[
            ['Fill your screen with green', 'Press Fullscreen, double-tap the preview or press F (Esc exits)'],
            ['Pick a shade of green', 'Choose one in the Shade menu, such as Emerald, Light Green or Dark Green'],
            ['Save it as an image file', 'Press Download PNG, then pick a size'],
            ['Make a web page background green', 'Press Copy CSS'],
          ]}
        />
        <p className={p}>
          The preview, download and CSS all use the shade you pick. Each PNG is a plain green bg in one solid color, with no watermark
          and no sign-up. This is a calm, decorative green; for keying out a video background, use the{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>Green Screen Background</Link> instead.
        </p>
      </Section>

      {/* Cluster: green background hd / background green hd / high resolution green background / green background png / download / for editing (~21K) */}
      <Section wide id="images-heading" title="Green Background HD: High Resolution PNG Download">
        <p className={p}>Download a green background HD image in any of these sizes, free:</p>
        <ul className={ul}>
          <li>1080p HD (1920 × 1080) and 2K (2560 × 1440) for slides, videos and photo editing.</li>
          <li>4K (3840 × 2160) when you need a high resolution green background for prints or TV screens.</li>
          <li>Phone (1080 × 2400) for a green wallpaper or story background.</li>
          <li>A custom size up to 8192 × 8192 for banners, flex prints and thumbnails.</li>
        </ul>
        <p className={p}>Every file is a lossless PNG, so the green stays clean and even when you edit on top of it.</p>
      </Section>

      {/* Cluster: green background design / cool green background / pretty, elegant green background / green vector / green mix / theme (~14K) */}
      <Section wide id="design-heading" title="Green Background Design Ideas: Cool and Elegant Looks">
        <ul className={ul}>
          <li>Elegant: pick Hunter Green or Dark Green and add white or gold text for invitations and certificates.</li>
          <li>Fresh and natural: pick Emerald or Kelly Green for eco, health and garden posters.</li>
          <li>
            Cool green background with a fade: pick the Forest style on the{' '}
            <Link href="/backgrounds/gradient-background" className={link}>Gradient Background</Link>, which blends dark teal into soft green.
          </li>
          <li>
            Green mix with other soft colors: the Mint Mix style on the{' '}
            <Link href="/backgrounds/pastel-background" className={link}>Pastel Background</Link> blends mint, lavender and peach.
          </li>
        </ul>
      </Section>

      {/* Cluster: light green background / pista colour background / light pista / plain light green / soft green / dark green (~12K) */}
      <Section wide id="shades-heading" title="Light Green Background and Other Green Background Shades">
        <Table
          caption="Green shades in the Shade menu"
          head={['Shade', 'Hex', 'Looks']}
          rows={[
            ['Green (default)', '#16A34A', 'Fresh leaf green'],
            ['Light Green', '#90EE90', 'Soft, light green background'],
            ['Pistachio', '#93C572', 'Muted pista green'],
            ['Lime / Kelly Green', '#32CD32 / #4CBB17', 'Bright and lively'],
            ['Emerald / Mint', '#50C878 / #3EB489', 'Cool, slightly blue green'],
            ['Forest / Hunter / Dark Green', '#228B22 / #355E3B / #006400', 'Deep and calm'],
            ['Olive', '#808000', 'Earthy yellow-green'],
          ]}
        />
        <p className={p}>
          For a light green background, pick Light Green; for a pista colour background, pick Pistachio. Use dark text on both. For a darker
          look, pick Dark Green or Hunter Green and use white text.
        </p>
      </Section>

      {/* Cluster: green and white background / green white background / white green background / simple green and white (~2.4K) */}
      <Section wide id="white-heading" title="Green Background With White: Green and White Looks">
        <p className={p}>
          This page makes one solid green. For a green and white background, download a green PNG and add white text, a white border or
          white shapes in your editor, or press Copy CSS and set white text on your web page. For a mostly white look with a hint of
          green, pick Light Green, or start from the{' '}
          <Link href="/backgrounds/white-background" className={link}>White Background</Link> and add green on top.
        </p>
      </Section>
    </div>
  )
}
