import Link from 'next/link'
import { Section, Table, h3, link, p, ul } from '@/components/home/guide-parts'

/**
 * Sections for the Green Screen page (English H1, 74K). Headings are 2–3 words on related terms, without the H1.
 * Keyword plan (Keywords Everywhere, US): main keyword ~2–3 in body; partials green screen color (1.3K), green screen video (1.6K),
 * green screen image (1K); semantic chroma key (5.4K, ~4–5 total), chroma key green (1.3K), solid green (4.4K); mentions how to use
 * a green screen, green screen lighting, green screen vs blue screen, lime green, neon green, green tint on screen. Backdrop terms
 * (green screen background / backdrop, green background) belong to their background pages and are linked once.
 * Line phrases: "key out the green in editing", "turn any display into a backdrop".
 * Facts: #00FF00; Brightness slider (70% ≈ #00B300, 50% ≈ #008000); Neutral / Warm / Cool; Keep screen awake; double-tap for
 * fullscreen; Download PNG at 1080p, 2K, 4K, phone size or a custom size.
 */
export function GreenScreenGuide() {
  return (
    <div className="space-y-12 py-10 sm:space-y-16 sm:py-14">
      {/* Cluster: green screen color (1.3K) / chroma key green (1.3K) / solid green (4.4K) / lime + neon green */}
      <Section wide id="color-heading" title="Shade Guide">
        <p className={p}>
          The page shows solid green, #00FF00 (RGB 0, 255, 0). Use the Brightness slider to get the green screen color you need, and keep
          the warmth on Neutral so the shade stays clean.
        </p>
        <Table
          caption="Green shades and how to get them on this page"
          head={['Shade', 'Hex', 'How to get it', 'Best for']}
          rows={[
            ['Bright, lime or neon green', '#00FF00', 'Brightness 100%', 'Pixel tests and the most vivid backdrop; as close to lime green or neon green as a display gets'],
            ['Chroma key green', '#00B300 (close to the #00B140 standard)', 'Brightness 70%', 'Keying video with less color spill'],
            ['Dark green', '#008000', 'Brightness 50%', 'A softer backdrop in dim rooms'],
          ]}
        />
        <h3 className={h3}>Spill Control</h3>
        <p className={p}>
          Keying software removes any even, saturated green, but a very bright display throws green light onto whatever sits in front of
          it. That &quot;spill&quot; leaves a fringe after keying. Around 70% brightness is the green screen color that keys cleanly with
          much less of it.
        </p>
        <p className={p}>
          Looking for light green or pastel shades? Browse the <Link href="/backgrounds/green-background" className={link}>green background</Link>{' '}
          collection.
        </p>
      </Section>

      {/* Cluster: how to use a green screen (2.4K) / computer, laptop or phone as a backdrop */}
      <Section wide id="computer-heading" title="Small Backdrops">
        <p className={p}>
          Wondering how to use a green screen without buying one? A monitor, laptop, tablet or phone can turn any display into a backdrop
          for small shots: products, hands, toys and close-ups.
        </p>
        <h3 className={h3}>Setup Checklist</h3>
        <ul className={ul}>
          <li>Open this page on the device and double-tap for fullscreen.</li>
          <li>Turn on Keep screen awake so the color doesn&apos;t switch off mid-take.</li>
          <li>Set Brightness to about 70% for an even field without hotspots.</li>
          <li>Keep your subject 20–30 cm (8–12 in) in front of the display so green light doesn&apos;t spill onto it.</li>
          <li>Film straight on. Viewing angles can make a display look darker at the edges.</li>
        </ul>
        <h3 className={h3}>Lighting Basics</h3>
        <p className={p}>
          Good green screen lighting means lighting the subject, not the backdrop: the display already glows on its own. Put a lamp or
          window light on the object from the front or side, and keep room lights off the glass so there are no reflections to clean up
          later.
        </p>
        <h3 className={h3}>Bigger Shots</h3>
        <p className={p}>
          A display is too small to sit behind a person. For full-body or face-cam shots, hang green fabric behind you, or add a backdrop in
          your editor instead.
        </p>
      </Section>

      {/* Cluster: green screen video (1.6K) / green screen image (1K) / chroma key (5.4K) */}
      <Section wide id="video-heading" title="Editing Workflow">
        <p className={p}>
          Once the clip is recorded, you key out the green in editing: the keyer picks the color and makes it transparent, so a new scene
          shows through. Every green screen video works the same way, whether it was filmed in a studio or in front of a tablet.
        </p>
        <h3 className={h3}>PNG Export</h3>
        <p className={p}>
          Need a green screen image for your timeline rather than on a display? Use Download under the preview to save a PNG at 1080p, 2K,
          4K, a phone size or a custom size, then drop it into your project as a placeholder or a green screen video layer.
        </p>
        <h3 className={h3}>Keying Tools</h3>
        <Table
          caption="Where to remove green in common kinds of software"
          head={['Kind of app', 'Look for']}
          rows={[
            ['Streaming and recording software', 'A Chroma Key filter on the camera source'],
            ['Phone video editors', 'Remove background or a keying option'],
            ['Desktop video editors', 'A keyer or color key effect'],
            ['Video-call apps', 'Virtual background with a green backdrop option'],
          ]}
        />
        <h3 className={h3}>Call Backgrounds</h3>
        <p className={p}>
          Most video-call apps can blur or replace your background without any green, but real green fabric behind you gives cleaner edges
          around hair and hands. For chroma-ready images, see the{' '}
          <Link href="/backgrounds/green-screen-background" className={link}>green screen background</Link> set.{' '}
          <Link href="/glossary/chroma-key" className={link}>Chroma key</Link> explains how keying works.
        </p>
      </Section>

      {/* Scenarios: shot recipes, each with who / setup / result. */}
      <Section wide id="recipes-heading" title="Shot Recipes">
        <h3 className={h3}>Product Close-Up</h3>
        <ul className={ul}>
          <li>Who: an online seller filming rings and earrings.</li>
          <li>Setup: a tablet at 70% brightness, the jewelry on a small stand 25 cm in front, a desk lamp from the side.</li>
          <li>Result: the seller can key out the green in editing and drop each piece onto a clean studio scene.</li>
        </ul>
        <h3 className={h3}>Hand Tutorials</h3>
        <ul className={ul}>
          <li>Who: a nail artist recording quick how-to clips.</li>
          <li>Setup: a phone in fullscreen behind the hand, Keep screen awake on, camera straight on.</li>
          <li>Result: the hand floats over any pattern they choose later.</li>
        </ul>
        <h3 className={h3}>Toy Stop-Motion</h3>
        <ul className={ul}>
          <li>Who: a ten-year-old making a short animation with action figures.</li>
          <li>Setup: an old laptop on the table as the backdrop, frames shot one by one.</li>
          <li>Result: the figures appear to fight on the moon, with no paint or fabric needed.</li>
        </ul>
        <h3 className={h3}>Science Fair Booth</h3>
        <ul className={ul}>
          <li>Who: a student explaining how weather presenters stand in front of maps.</li>
          <li>Setup: a monitor showing #00FF00 and a webcam feeding a free keying app.</li>
          <li>Result: visitors watch their own hand disappear and see why presenters avoid green clothes.</li>
        </ul>
        <h3 className={h3}>Short-Form Clips</h3>
        <ul className={ul}>
          <li>Who: a creator making vertical videos about gadgets.</li>
          <li>Setup: a second phone behind the gadget, Brightness 70%, room lights off the glass.</li>
          <li>Result: one tap of a keying effect is all it takes to turn any display into a backdrop for a new scene.</li>
        </ul>
      </Section>

      {/* Mention: green screen vs blue screen (1.6K) */}
      <Section wide id="versus-heading" title="Green Versus Blue">
        <p className={p}>
          The green screen vs blue screen choice comes down to what you are filming. Green is brighter, so cameras need less light and keys
          come out cleaner. Blue suits subjects that are green themselves, such as plants or green clothes, and spills less in dark scenes. Whichever you pick, keep it even: wrinkles, shadows and hotspots are harder to remove than the color itself, which is why a glowing display often keys more cleanly than a creased sheet.
          For blue, open the <Link href="/blue-screen" className={link}>blue screen</Link>.
        </p>
      </Section>

      {/* Supporting: subpixel and uniformity check */}
      <Section wide id="check-heading" title="Pixel Uniformity">
        <p className={p}>
          Green carries most of the brightness we see, so darker corners or cloudy patches stand out on a full green field. A dark dot is a
          dead green subpixel, while a yellow or cyan dot means a red or blue subpixel is stuck on. Run the{' '}
          <Link href="/gray-screen" className={link}>grey screen</Link> or read the{' '}
          <Link href="/screen-problems/stuck-pixel" className={link}>stuck pixel guide</Link> for next steps. A black dot that shows on the{' '}
          <Link href="/" className={link}>white screen</Link> as well is a fully dead pixel.
        </p>
      </Section>

      {/* Mention: green tint on screen (49.5K) */}
      <Section wide id="tint-heading" title="Tinted Displays">
        <p className={p}>
          A green tint on screen when nothing green is open usually comes from a loose or damaged video cable, a color setting that was
          changed, or a graphics driver problem. Reseat the cable, reset the monitor&apos;s picture settings and update the driver; if the
          tint stays on a plain white page, the panel itself may need service. Phones can show a green cast too after a drop or water damage, and a quick look at the red and blue screens helps you tell a color setting from a hardware fault.
        </p>
      </Section>
    </div>
  )
}
