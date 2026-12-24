import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Matrix Screensaver page, H1 "Matrix Screensaver" (English). Headings are 2–3 words on related terms,
 * without the H1. Keyword plan: main keyword in the glance answer and one FAQ; partials matrix code / matrix background /
 * matrix wallpaper ×2; semantic matrix rain / digital rain / code rain ×2; line phrases "turn your monitor into falling
 * code" and "use falling code as a stream backdrop" ×2; long-tail variants mentioned once. No film titles.
 * Facts match MatrixScreensaver: black canvas; each column has a bright, pale leading character and a colored trail that
 * fades; Color Green (#00FF41) / Blue / Red / Gold; Pause / Resume; More: Characters Katakana (half-width katakana, digits
 * and symbols) / Binary / Alphanumeric, Speed 1–10 (default 6), Density 1–5 (default 4), Character size 12–32 px (default
 * 18). Changing density or size restarts the columns. Reduced-motion settings slow the rain. Double-click for fullscreen.
 */
function Run({ who, goal, children }: { who: string; goal: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <strong className="text-foreground">{who}</strong>
      <p className={p}>
        <em>Goal:</em> {goal}
      </p>
      <p className={p}>
        <em>How:</em> {children}
      </p>
    </div>
  )
}

export function MatrixScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      <Section wide id="saver-heading" title="Falling Glyphs">
        <p className={p}>
          This page fills a black display with columns of falling characters. Each column is led by a bright, almost white glyph, with a
          colored trail that fades behind it, so the code seems to glow as it drops. That glowing matrix rain is drawn live in your
          browser, so it never loops the way a matrix gif or a video does, and it stays sharp on any resolution.
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-foreground/40 sm:text-[15px]">
          <li>Pick a color: Green, Blue, Red or Gold.</li>
          <li>Set the character set, speed, density and size in the settings.</li>
          <li>Double-click the preview or press F to go fullscreen. Press Esc to exit.</li>
        </ol>
        <p className={p}>
          It works as an online screensaver on Windows, Mac, Chromebooks, tablets, phones and smart TVs, with nothing to install. Three
          clicks are enough to turn your monitor into falling code.
        </p>
        <h3 className={h3}>Windows and Mac</h3>
        <p className={p}>
          People often search for a matrix screensaver windows 11 or matrix screensaver mac download. A browser page can&apos;t be picked
          in your system screen saver settings, and it doesn&apos;t stop the display from sleeping. Instead, open it in fullscreen on a
          spare monitor, TV or desk display whenever you want the rain, and set the device&apos;s screen timeout to a longer option. No
          installer also means no risk from a random matrix screen saver file found online.
        </p>
      </Section>

      <Section wide id="settings-heading" title="Rain Controls">
        <Table
          caption="Settings for the falling characters"
          head={['Setting', 'Choices', 'Default']}
          rows={[
            ['Color', 'Green, Blue, Red, Gold', 'Green (#00FF41), the classic look'],
            ['Characters', 'Katakana, Binary or Alphanumeric', 'Katakana, mixed with digits and symbols'],
            ['Speed', '1 to 10', '6'],
            ['Density', '1 (sparse) to 5 (dense)', '4'],
            ['Character size', '12 to 32 px', '18 px'],
          ]}
        />
        <ul className={ul}>
          <li>Changing Density or Character size starts the columns over, so the display briefly clears.</li>
          <li>Pause freezes the code rain on a still frame; press it again to resume.</li>
          <li>If your device is set to reduce motion, the drops fall a little slower.</li>
        </ul>
        <h3 className={h3}>Look Presets</h3>
        <Table
          caption="Setting combinations for different moods"
          head={['Look', 'Color', 'Characters', 'Speed / density / size']}
          rows={[
            ['Classic film-style matrix effect', 'Green', 'Katakana', '6 / 5 / 14 px'],
            ['Calm desk display', 'Green or Gold', 'Binary', '2 / 2 / 24 px'],
            ['Cold server room', 'Blue', 'Alphanumeric', '5 / 4 / 16 px'],
            ['Alarm or system breach', 'Red', 'Katakana', '10 / 5 / 12 px'],
          ]}
        />
        <p className={p}>
          Small characters at high density give the busiest matrix animation, while large ones at low density read clearly from across a
          room. Gold on black is the softest option for long evenings.
        </p>
        <h3 className={h3}>Smooth Playback</h3>
        <p className={p}>
          The rain is drawn with the browser&apos;s canvas, so it runs smoothly even on older laptops and budget TVs. If the motion stutters,
          lower Density first, then raise Character size: fewer columns means less work per frame. Closing other heavy tabs helps too,
          especially when you capture the window in streaming software.
        </p>
        <p className={p}>
          Streamers who use falling code as a stream backdrop usually add it as a window capture rather than a full display capture, which
          keeps notifications and the taskbar out of the shot. Black around the glyphs also keys out cleanly if you want only the
          characters over another scene, and the result looks sharper than any looping matrix wallpaper video.
        </p>
      </Section>

      <Section wide id="scenarios-heading" title="Who Runs It">
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Run who="Indie filmmaker" goal="a believable matrix computer screen behind an actor, without paying for screen graphics.">
            Green, density 5 and 12 px characters on a monitor in the back of the shot. Shooting slightly off-axis hides the pixel grid,
            and Pause holds a frame if a take needs to match.
          </Run>
          <Run who="Streamer" goal="use falling code as a stream backdrop on a starting-soon scene.">
            Blue at speed 4, captured as a window in streaming software. The slow fall keeps the scene moving without pulling attention
            from the countdown text on top.
          </Run>
          <Run who="Halloween or escape-room host" goal="a wall of code that feels like a system breach.">
            Red at speed 10 and density 5 on a TV, next to the hacked screen prank. Lights low, the digital rain fills the room with a
            warning glow.
          </Run>
          <Run who="Coding teacher" goal="a calm break screen between lessons.">
            Binary, speed 2, density 2 on the classroom projector. Students recognise the hacker screensaver look, and the 0s and 1s make
            a natural talking point about how computers store data.
          </Run>
          <Run who="Office worker" goal="turn your monitor into falling code during lunch.">
            Gold, density 2 and 20 px characters in fullscreen on the spare display. It looks like a matrix live wallpaper but costs no
            battery once the page is closed.
          </Run>
        </div>
      </Section>

      <Section wide id="background-heading" title="Still Wallpaper">
        <p className={p}>
          There&apos;s no download, but a still matrix wallpaper takes three steps: press the Pause button in the corner when the columns look right, go fullscreen,
          then take a screenshot. On a 4K display the capture is already full resolution, so you get a matrix wallpaper 4k image with no
          upscaling.
        </p>
        <ul className={ul}>
          <li>
            <strong className="text-foreground">Desktop:</strong> set the screenshot as a matrix code wallpaper, or keep the page running on
            a second monitor as a moving matrix background.
          </li>
          <li>
            <strong className="text-foreground">Phone:</strong> pick a larger character size first, so the glyphs stay readable on a small
            lock screen.
          </li>
          <li>
            <strong className="text-foreground">Video calls:</strong> share the window as a matrix code background behind you, or save a
            screenshot as a virtual matrix background.
          </li>
        </ul>
        <p className={p}>
          Searching for a matrix code rain image? Switching Characters to Alphanumeric gives readable letters, while Katakana keeps the
          classic look of the matrix falling code with its mirrored symbols.
        </p>
      </Section>

      <Section wide id="more-heading" title="Hacker Extras">
        <p className={p}>
          For a screen that types matrix code as you hit keys, try the <Link href="/hacker-typer" className={link}>hacker typer</Link>.
          For flashing warnings, use the <Link href="/hacked-screen" className={link}>hacked screen prank</Link>. Together with the green
          digital rain, they make a full hacker desk in three browser tabs.
        </p>
      </Section>
    </div>
  )
}
