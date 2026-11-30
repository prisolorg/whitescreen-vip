import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Pink Screen page (English). The main keyword sits in the H1 only; other headings describe the task.
 * Order follows search demand and autocomplete: pink light / lighting (~4.8K + autocomplete selfie, photo, FaceTime,
 * TikTok, lip sync) → bright / hot pink shades (~8K) → hot pink background and wallpaper (~4.4K + autocomplete
 * wallpaper, laptop). Light pink backgrounds (~19K) live on /backgrounds/light-pink-background, linked once below.
 * Facts match the studio tool: #FF69B4; Warm #FF4F64, Cool #DD5FB4; Brightness 10–100%; Keep screen awake; Download PNG.
 */
export function PinkScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: pink light / pink lighting / pink LED (~4.8K) + autocomplete photo, selfie, lighting, FaceTime, TikTok, lip sync */}
      <Section wide id="light-heading" title="A Flattering Light for Selfies, Photos and Videos">
        <p className={p}>
          A pink screen gives you soft, flattering light with nothing more than a spare phone, tablet or laptop. It warms up skin tones
          and adds a rosy glow, no pink LED or ring light needed. Double-tap the preview for fullscreen to get started.
        </p>
        <h3 className={h3}>Settings for Each Use</h3>
        <Table
          caption="Ways to use the pink screen as a light"
          head={['Use', 'Settings', 'Tip']}
          rows={[
            ['Selfies and photos', 'Brightness 100%', 'Hold a second phone or tablet just off to the side of your face'],
            ['FaceTime and video calls', 'Brightness 70–100%', 'Place the screen behind your camera, facing you'],
            ['TikTok and lip sync videos', 'Brightness 100%, Warm', 'Turn off room lights so the pink glow stands out'],
            ['Room and mood lighting', 'Brightness 40–70%', 'Point the screen at a wall to spread the glow'],
          ]}
        />
        <h3 className={h3}>Keeping It On for Hours</h3>
        <p className={p}>
          Turn on Keep screen awake and the display stays lit as long as the page is open, in browsers that support it. Plug in for long
          sessions, since a bright screen drains the battery fast. When you want neutral, true-to-life light instead, switch to the{' '}
          <Link href="/" className={link}>white screen</Link>.
        </p>
      </Section>

      {/* Cluster: bright pink (~7.3K) + hot / bright / dark / neon pink screen shades (~760) */}
      <Section wide id="shade-heading" title="Hot Pink, Bright Pink and Deeper Shades">
        <p className={p}>
          This page shows hot pink, #FF69B4 (RGB 255, 105, 180): a bright pink with a little blue in it. The controls under the preview
          shift the pink screen warmer, cooler or darker.
        </p>
        <Table
          caption="Pink shades and how to get them"
          head={['Shade', 'How to get it', 'Looks']}
          rows={[
            ['Hot pink / bright pink', 'Neutral, Brightness 100%', 'Vivid and playful (#FF69B4)'],
            ['Coral pink', 'Warm', 'Warmer, peachy pink (#FF4F64)'],
            ['Rose pink', 'Cool', 'Cooler, slightly more magenta (#DD5FB4)'],
            ['Dark pink', 'Brightness 50–70%', 'Deeper, dusky pink (#80355A–#B34A7E)'],
            ['Light / baby pink', 'Light pink background page (see below)', 'Soft and pale (#FFB6C1)'],
          ]}
        />
        <h3 className={h3}>Going Bolder With Neon Pink</h3>
        <p className={p}>
          For a stronger, electric pink with more blue, open the <Link href="/magenta-screen" className={link}>magenta screen</Link>.
        </p>
      </Section>

      {/* Cluster: hot pink background (~4.1K) + background pink / pink bg + autocomplete wallpaper, laptop */}
      <Section wide id="background-heading" title="Hot Pink Backgrounds and Wallpapers">
        <p className={p}>
          Need the color as a file? Use Download under the preview. Your brightness and warmth are applied to the image.
        </p>
        <h3 className={h3}>Sizes for Each Screen</h3>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Laptop and desktop:</strong> 1080p, 2K or 4K.
          </li>
          <li>
            <strong className="text-foreground">Phone wallpaper:</strong> Phone (1080×2400), or your phone&apos;s exact size as a custom size.
          </li>
          <li>
            <strong className="text-foreground">Anything else:</strong> a custom width and height up to 8K, like 1080×1920 for TikTok and Reels.
          </li>
        </ul>
        <h3 className={h3}>Softer, Lighter Pinks</h3>
        <p className={p}>
          For baby or pastel pink, use the <Link href="/backgrounds/light-pink-background" className={link}>light pink background</Link>{' '}
          (#FFB6C1), or browse the <Link href="/backgrounds/pink-background" className={link}>pink background</Link> collection for more
          shades.
        </p>
      </Section>
    </div>
  )
}
