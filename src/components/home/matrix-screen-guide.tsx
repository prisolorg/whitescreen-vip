import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Matrix Screensaver page, H1 "Matrix Screensaver" (English). The main keyword sits in the H1 only; other
 * headings describe the task. Order follows search demand: matrix screensaver / matrix screen saver / screensaver online /
 * online screensaver (~660) → matrix screen / matrix computer screen / the matrix green screen / matrix hacking screen
 * (~450) → matrix wallpaper / matrix background / matrix code / fondo matrix (~390).
 * Facts match MatrixScreensaver: black canvas; each column has a bright, pale leading character and a colored trail that
 * fades; Color Green (#00FF41) / Blue / Red / Gold; Pause / Resume; More: Characters Katakana (half-width katakana, digits
 * and symbols) / Binary / Alphanumeric, Speed 1–10 (default 6), Density 1–5 (default 4), Character size 12–32 px (default
 * 18). Changing density or size restarts the columns. Reduced-motion settings slow the rain. Double-click for fullscreen.
 */
export function MatrixScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: matrix screensaver / matrix screen saver / screensaver online / online screensaver / screen saver online (~660) */}
      <Section wide id="saver-heading" title="Digital Rain Online">
        <p className={p}>
          This Matrix screensaver fills a black screen with columns of falling characters. Each column is led by a bright, almost white
          character, with a colored trail that fades behind it, so the code seems to glow as it drops. It runs online with nothing to
          install, on Windows, Mac, Chromebooks, tablets and phones.
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Pick a color: Green, Blue, Red or Gold.</li>
          <li>Open More for the character set, speed, density and size.</li>
          <li>Double-click the preview or press F to fill the screen. Press Esc to exit.</li>
        </ol>
        <h3 className={h3}>Desktop Screen Saver</h3>
        <p className={p}>
          A browser page can&apos;t replace the screen saver in your Windows or macOS settings, and it doesn&apos;t stop your display from
          sleeping. Open it in fullscreen on a spare monitor, a TV or a desk display when you want the rain running, and set the
          device&apos;s screen timeout to a longer option.
        </p>
      </Section>

      {/* Cluster: matrix screen / matrix screens / matrix computer screen / the matrix green screen / matrix hacking screen (~450) */}
      <Section wide id="settings-heading" title="Code Rain Settings">
        <Table
          caption="Matrix screensaver settings"
          head={['Setting', 'Choices', 'Default']}
          rows={[
            ['Color', 'Green, Blue, Red, Gold', 'Green, the classic green screen look'],
            ['Characters (More)', 'Katakana, Binary or Alphanumeric', 'Katakana, mixed with digits and symbols'],
            ['Speed (More)', '1 to 10', '6'],
            ['Density (More)', '1 (sparse) to 5 (dense)', '4'],
            ['Character size (More)', '12 to 32 px', '18 px'],
          ]}
        />
        <ul className={ul}>
          <li>Changing Density or Character size starts the columns over, so the screen briefly clears.</li>
          <li>Small characters at high density give the busiest, most film-like matrix computer screen.</li>
          <li>Binary with a slow speed looks calmer, which suits a desk display you see all day.</li>
          <li>If your device is set to reduce motion, the rain falls a little slower.</li>
        </ul>
        <h3 className={h3}>Hacking Screen Alternatives</h3>
        <p className={p}>
          For a screen that types code as you hit keys, try the <Link href="/hacker-typer" className={link}>hacker typer</Link>. For
          flashing warnings, use the <Link href="/hacked-screen" className={link}>hacked screen prank</Link>.
        </p>
      </Section>

      {/* Cluster: matrix wallpaper / matrix wallpapers / matrix background / matrix code / fondo matrix (~390) */}
      <Section wide id="background-heading" title="Matrix Code Wallpaper">
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Second monitor or TV:</strong> leave the Matrix screensaver running in fullscreen as a
            moving background.
          </li>
          <li>
            <strong className="text-foreground">Streams and video calls:</strong> share the window as a matrix code backdrop behind you.
          </li>
          <li>
            <strong className="text-foreground">Still wallpaper:</strong> press Pause in fullscreen to freeze the rain, then take a
            screenshot for your desktop or phone.
          </li>
        </ul>
      </Section>
    </div>
  )
}
