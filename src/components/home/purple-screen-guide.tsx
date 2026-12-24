import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Purple Screen page (English). The main keyword sits in the H1 only; other headings describe the task.
 * Order follows search demand: purple screen + misspellings / purple display (~11.5K) → purple light / purple light screen /
 * purple uv light screen (~3K) → violet / bright / light / dark purple screen (~0.3K). Light purples live on
 * /backgrounds/purple-background. Hex values come from the studio's shownColor(): #8000FF; Warm (3500 K) #80008D;
 * Cool (8000 K) #6F00FF; Brightness 50% #400080, 30% #26004C.
 */
export function PurpleScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: purple screen / purple screens / screen purple / a purple screen / purple display + misspellings (~11.5K) */}
      <Section wide id="use-heading" title="What You Can Do With It">
        <p className={p}>
          This page fills your display with vivid purple, #8000FF (full blue, half red, no green). Double-tap the preview for fullscreen and
          turn on Keep screen awake so the purple screen stays lit. Press Esc to exit.
        </p>
        <h3 className={h3}>Popular Uses</h3>
        <Table
          caption="Ways to use a purple screen"
          head={['Use', 'Tip']}
          rows={[
            ['Mood and party lighting', 'Full brightness in a dark room, screen facing a wall'],
            ['Gaming and streaming backdrop', 'Put a tablet or second monitor behind you, out of shot'],
            ['Wallpaper or slide background', 'Download a PNG at 1080p, 2K, 4K, Phone (1080×2400) or a custom size'],
            ['Display check', 'A green subpixel stuck on shows as a pale dot'],
          ]}
        />
      </Section>

      {/* Cluster: purple light / purple light screen / purple uv light screen (~3K) */}
      <Section wide id="light-heading" title="A Purple Glow for Rooms, Photos and Streams">
        <p className={p}>
          At 100% brightness, the purple screen becomes a soft colored light for photos, TikTok videos, a gaming corner or a calm room. A
          laptop or TV lights a bigger area than a phone.
        </p>
        <h3 className={h3}>Warmer or Cooler Glow</h3>
        <ul className={ul}>
          <li>Warm gives a redder, plum-like purple; Cool gives a bluer violet.</li>
          <li>Hold the screen to one side of your face for a colored rim light in selfies.</li>
          <li>Move the screen closer rather than chasing more brightness. A display is far weaker than a lamp.</li>
        </ul>
        <h3 className={h3}>Why It Can&apos;t Replace a UV Light</h3>
        <p className={p}>
          Screens give off no ultraviolet, so even though the color looks like a black light, it can&apos;t make fluorescent paint glow,
          reveal UV ink or check banknotes.
        </p>
      </Section>

      {/* Cluster: violet screen / bright purple screen / light purple screen / dark purple screen / plain light purple screen (~0.3K) */}
      <Section wide id="shade-heading" title="Violet, Dark Purple and Lighter Shades">
        <Table
          caption="Purple shades and how to get them"
          head={['Shade', 'How to get it', 'Shows']}
          rows={[
            ['Bright purple / violet', 'Neutral, Brightness 100%', '#8000FF'],
            ['Redder plum purple', 'Warm', '#80008D'],
            ['Bluer violet', 'Cool', '#6F00FF'],
            ['Dark purple', 'Brightness 50%', '#400080'],
            ['Deep, almost black purple', 'Brightness 30%', '#26004C'],
          ]}
        />
        <h3 className={h3}>Lilac, Lavender and Other Light Purples</h3>
        <p className={p}>
          The Brightness slider only darkens the color. For lighter shades such as Lilac and Lavender, or richer ones like Amethyst and
          Indigo, open the <Link href="/backgrounds/purple-background" className={link}>purple background</Link> page. For a louder
          pink-purple, try the <Link href="/magenta-screen" className={link}>magenta screen</Link>.
        </p>
        <h3 className={h3}>Turning It Into a Wallpaper</h3>
        <p className={p}>
          Download PNG saves the purple you see, with brightness and warmth applied, at 1080p, 2K, 4K, phone size or a custom size up to 8K.
        </p>
      </Section>

      {/* Supporting: subpixel check */}
      <Section wide id="test-heading" title="Spotting Stuck Green Subpixels">
        <p className={p}>
          Purple switches the green subpixels off, so one that&apos;s stuck on shows up as a pale or whitish dot. A black dot means a red or
          blue subpixel isn&apos;t lighting. Confirm what you find with the{' '}
          <Link href="/dead-pixel-test" className={link}>dead pixel test</Link>.
        </p>
      </Section>
    </div>
  )
}
